"""Build the independent Android reader around the exact desktop V4 file."""
from argparse import ArgumentParser
from hashlib import file_digest
from pathlib import Path
import json
import os
import re
import secrets
import shutil
import subprocess
import tempfile
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path(__file__).resolve().parent
SOURCE_SHA = "ec12ba6c818af8836b9e71b0f4b44a595608ba13c0177a559fff4c7541d2790f"
APK_NAME = "日语交互式学习大典（V4 多插图版）.apk"
ALIAS = "taizen-v4"
PASS_VARIABLE = "TAIZEN_V4_APK_SIGNING_PASSWORD"


def android_tools():
    sdk = os.environ.get("ANDROID_HOME") or os.environ.get("ANDROID_SDK_ROOT")
    jdk = os.environ.get("JAVA_HOME")
    if not sdk or not jdk:
        raise ValueError("Set ANDROID_HOME and JAVA_HOME before building")
    return Path(sdk) / "build-tools/34.0.0", Path(sdk) / "platforms/android-34/android.jar", Path(jdk) / "bin"


def executable(directory, name):
    return directory / (name + ".exe" if os.name == "nt" else name)


def exec_tool(*args, cwd=ROOT, env=None):
    process = subprocess.run([str(a) for a in args], check=True, cwd=cwd, env=env, stdout=subprocess.PIPE)
    return process.stdout.decode("utf-8", "replace")


def sha(path):
    with path.open("rb") as stream:
        return file_digest(stream, "sha256").hexdigest()


def signing_key(stage, jdk):
    base = ROOT / ".local-keys"
    base.mkdir(exist_ok=True)
    key, password = base / "taizen-v4.p12", base / "taizen-v4-password.local"
    if key.is_file() != password.is_file():
        raise ValueError("Incomplete local signing identity; will not replace it")
    env = dict(os.environ)
    if key.is_file():
        env[PASS_VARIABLE] = password.read_text("utf-8").strip()
    else:
        env[PASS_VARIABLE] = secrets.token_urlsafe(32)
        new_key = stage / "new.p12"
        exec_tool(executable(jdk, "keytool"), "-genkeypair", "-keystore", new_key,
                  "-storetype", "PKCS12", "-storepass:env", PASS_VARIABLE,
                  "-alias", ALIAS, "-keyalg", "RSA", "-keysize", "2048",
                  "-validity", "10000", "-dname", "CN=Taizen V4 Offline Reader", env=env)
        with password.open("x", encoding="utf-8") as stream:
            stream.write(env[PASS_VARIABLE] + "\n")
        new_key.rename(key)
    return key, env


def build(source):
    if source.stat().st_size != 47_514_163 or sha(source) != SOURCE_SHA:
        raise ValueError("Input is not the verified original desktop V4")
    bt, android, jdk = android_tools()
    cache = ROOT / ".work"
    cache.mkdir(exist_ok=True)
    output = ROOT / "dist" / APK_NAME
    evidence = ROOT / "verified"
    output.parent.mkdir(exist_ok=True)
    evidence.mkdir(exist_ok=True)
    if output.exists():
        raise FileExistsError(output)
    with tempfile.TemporaryDirectory(prefix="taizen-android-", dir=cache) as name:
        stage = Path(name).resolve()
        if stage.parent != cache.resolve() or not stage.name.startswith("taizen-android-"):
            raise ValueError("Unexpected native staging directory")
        shutil.copytree(ROOT / "android", stage / "android")
        for folder in ("classes", "dex", "r"):
            (stage / folder).mkdir()
        exec_tool(executable(bt, "aapt2"), "compile", "--dir", "android/res", "-o", "res.zip", cwd=stage)
        exec_tool(executable(bt, "aapt2"), "link", "-I", android, "--manifest", "android/AndroidManifest.xml",
                  "--java", "r", "-o", "resources.apk", "res.zip", cwd=stage)
        java_files = [*(stage / "android/src").rglob("*.java"), *(stage / "r").rglob("*.java")]
        exec_tool(executable(jdk, "javac"), "--release", "8", "-encoding", "UTF-8", "-classpath", android,
                  "-d", stage / "classes", *java_files)
        with ZipFile(stage / "classes.jar", "w") as classes:
            for f in (stage / "classes").rglob("*.class"):
                classes.write(f, f.relative_to(stage / "classes").as_posix())
        exec_tool(executable(jdk, "java"), "-cp", bt / "lib/d8.jar", "com.android.tools.r8.D8",
                  "--release", "--min-api", "24", "--lib", android,
                  "--output", stage / "dex", stage / "classes.jar")
        with ZipFile(stage / "unsigned.apk", "w") as apk, ZipFile(stage / "resources.apk") as resources:
            for member in resources.infolist():
                apk.writestr(member, resources.read(member))
            apk.write(stage / "dex/classes.dex", "classes.dex", ZIP_DEFLATED)
            apk.write(source, "assets/index.html", ZIP_DEFLATED, compresslevel=9)

        exec_tool(executable(bt, "zipalign"), "-p", "4", "unsigned.apk", "aligned.apk", cwd=stage)
        key, env = signing_key(stage, jdk)
        signer = bt / "lib/apksigner.jar"
        signed = stage / "signed.apk"
        exec_tool(executable(jdk, "java"), "-jar", signer, "sign", "--ks", key, "--ks-key-alias", ALIAS,
                  "--ks-pass", "env:" + PASS_VARIABLE, "--v4-signing-enabled", "false",
                  "--out", signed, stage / "aligned.apk", env=env)
        exec_tool(executable(bt, "zipalign"), "-c", "-p", "4", signed)
        signature = exec_tool(executable(jdk, "java"), "-jar", signer, "verify", "--verbose", "--print-certs", signed)
        assert all(re.search(f"Verified using v{n} scheme[^\\n]*true", signature) for n in (2, 3))
        badge = exec_tool(executable(bt, "aapt2"), "dump", "badging", signed)
        assert "package: name='com.nihongo.taizen' versionCode='1' versionName='4.0.0'" in badge
        manifest = exec_tool(executable(bt, "aapt2"), "dump", "xmltree", signed, "--file", "AndroidManifest.xml")
        assert "android.permission.INTERNET" not in manifest and re.search(r"debuggable[^\n]*=false", manifest)
        with ZipFile(signed) as apk:
            assert [n for n in apk.namelist() if n.startswith("assets/")] == ["assets/index.html"]
            with apk.open("assets/index.html") as stream, (evidence / "index.html").open("wb") as extracted:
                shutil.copyfileobj(stream, extracted)
        assert sha(evidence / "index.html") == SOURCE_SHA
        with output.open("xb") as final, signed.open("rb") as original:
            shutil.copyfileobj(original, final)
        assert sha(output) == sha(signed)
    result = {
        "file": str(output), "apkBytes": output.stat().st_size, "apkSHA256": sha(output),
        "V4SHA256": SOURCE_SHA, "package": "com.nihongo.taizen", "version": "4.0.0",
        "build": 1, "certificateSHA256": re.search(r"certificate SHA-256 digest:\s*(\w+)", signature)[1],
        "v2v3Signed": True, "noInternetPermission": True,
    }
    (evidence / "apk.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), "utf-8")
    print(json.dumps(result, ensure_ascii=False), flush=True)


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--html", type=Path, required=True)
    build(parser.parse_args().html.resolve(strict=True))
