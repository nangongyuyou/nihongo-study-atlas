/* Local Japanese laboratories; data are appended by compile_labs.py. No network, timers or global event handlers. */
(function () {
  'use strict';
  const material = {"pitch":[{"term":"橋","reading":"はし","pitch":2,"zh":"桥","note":"尾高，后续助词降。","evidence":[["nhk16",58184,"ハシ＼ [2]"],["daijisen",684728,"はし＼ [2]"],["shinmeikai8",231234,"ハシ＼ [2]"]]},{"term":"箸","reading":"はし","pitch":1,"zh":"筷子","note":"头高，第一拍之后已经降下。","evidence":[["nhk16",58182,"ハ＼シ [1]"],["daijisen",722167,"は＼し [1]"],["shinmeikai8",246814,"ハ＼シ [1]"]]},{"term":"端","reading":"はし","pitch":0,"zh":"边端","note":"平板，后续助词仍高。","evidence":[["nhk16",58179,"ハシ [0]"],["daijisen",714689,"はし [0]"],["shinmeikai8",246210,"ハシ＼ [2]"]]},{"term":"雨","reading":"あめ","pitch":1,"zh":"雨","note":"高度落在第一拍之后。","evidence":[["nhk16",26738,"ア＼メ [1]"],["daijisen",656804,"あ＼め [1]"],["shinmeikai8",267031,"ア＼メ [1]"]]},{"term":"飴","reading":"あめ","pitch":0,"zh":"糖果","note":"第二拍及后接助词相对高。","evidence":[["daijisen",618467,"あめ [0]"],["shinmeikai8",269294,"アメ [0]"]]},{"term":"熱い","reading":"あつい","pitch":2,"zh":"烫、热","note":"本书用 NHK16 的词典型②。","evidence":[["nhk16",16272,"アツ＼イ [2]"],["daijisen",611251,"あつ＼い [2]"]]},{"term":"厚い","reading":"あつい","pitch":0,"zh":"厚的","note":"NHK16 示范⓪。大辞泉另收②，不能断言所有说法必然对立。","evidence":[["nhk16",16046,"アツイ [0]"],["daijisen",588407,"あつい [0]"],["daijisen",638192,"あつ＼い [2]"]]},{"term":"紙","reading":"かみ","pitch":2,"zh":"纸","note":"与「髪」同音同调，单靠这一条线不能判断词义。","evidence":[["nhk16",5522,"カミ＼ [2]"],["daijisen",624818,"かみ＼ [2]"],["shinmeikai8",247645,"カミ＼ [2]"]]},{"term":"髪","reading":"かみ","pitch":2,"zh":"头发","note":"语境才分得出「纸」还是「头发」。","evidence":[["nhk16",5524,"カミ＼ [2]"],["daijisen",624817,"かみ＼ [2]"],["shinmeikai8",270313,"カミ＼ [2]"]]},{"term":"花","reading":"はな","pitch":2,"zh":"花","note":"尾高型；只说两拍时与平板的差异不易听出。","evidence":[["nhk16",59340,"ハナ＼ [2]"],["daijisen",717227,"はな＼ [2]"],["daijisen",720902,"おはな [0]"],["shinmeikai8",252895,"ハナ [0]"]]},{"term":"鼻","reading":"はな","pitch":0,"zh":"鼻子","note":"平板型；加助词后，线不会在词尾下降。","evidence":[["nhk16",59342,"ハナ [0]"],["daijisen",711167,"はな [0]"],["shinmeikai8",271293,"ハナ [0]"]]}],"pairs":[{"a":"開く","ar":"あく","b":"開ける","br":"あける","ax":"窓が開いた。","bx":"係の人が窓を開けた。","result":["窓が開いています。","換気のために、窓が開けてあります。"],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"閉まる","ar":"しまる","b":"閉める","br":"しめる","ax":"店のシャッターが閉まった。","bx":"店長がシャッターを閉めた。","result":["戸が閉まっています。","風が入らないように、戸が閉めてあります。"],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"消える","ar":"きえる","b":"消す","br":"けす","ax":"廊下の電気が消えた。","bx":"係の人が廊下の電気を消した。","result":["明かりが消えています。","上映のために、明かりが消してあります。"],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"壊れる","ar":"こわれる","b":"壊す","br":"こわす","ax":"古い時計が壊れた。","bx":"弟が誤って時計を壊した。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"付く","ar":"つく","b":"付ける","br":"つける","ax":"服に泥が付いた。","bx":"子どもが服に泥を付けた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"点く","ar":"つく","b":"点ける","br":"つける","ax":"玄関の明かりが点いた。","bx":"母が玄関の明かりを点けた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"入る","ar":"はいる","b":"入れる","br":"いれる","ax":"子猫が箱に入った。","bx":"私は子猫を箱に入れた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"出る","ar":"でる","b":"出す","br":"だす","ax":"箱から古い手紙が出た。","bx":"私は箱から古い手紙を出した。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"上がる","ar":"あがる","b":"上げる","br":"あげる","ax":"部屋の温度が上がった。","bx":"暖房で部屋の温度を上げた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"下がる","ar":"さがる","b":"下げる","br":"さげる","ax":"部屋の温度が下がった。","bx":"冷房で部屋の温度を下げた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"始まる","ar":"はじまる","b":"始める","br":"はじめる","ax":"午後の授業が始まった。","bx":"先生が午後の授業を始めた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"終わる","ar":"おわる","b":"終える","br":"おえる","ax":"朝の会議が終わった。","bx":"司会者が朝の会議を終えた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"落ちる","ar":"おちる","b":"落とす","br":"おとす","ax":"机から鉛筆が落ちた。","bx":"私が机から鉛筆を落とした。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"集まる","ar":"あつまる","b":"集める","br":"あつめる","ax":"駅前に人が集まった。","bx":"係の人が駅前に人を集めた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"決まる","ar":"きまる","b":"決める","br":"きめる","ax":"出発の時刻が決まった。","bx":"みんなで出発の時刻を決めた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"止まる","ar":"とまる","b":"止める","br":"とめる","ax":"入口の前で車が止まった。","bx":"父が入口の前に車を止めた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"戻る","ar":"もどる","b":"戻す","br":"もどす","ax":"本が元の棚に戻った。","bx":"私は本を元の棚に戻した。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"残る","ar":"のこる","b":"残す","br":"のこす","ax":"机の上に一枚の写真が残った。","bx":"姉が机の上に一枚の写真を残した。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"動く","ar":"うごく","b":"動かす","br":"うごかす","ax":"大きな岩が少し動いた。","bx":"三人で大きな岩を動かした。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"直る","ar":"なおる","b":"直す","br":"なおす","ax":"壊れていた時計が直った。","bx":"父が壊れていた時計を直した。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"治る","ar":"なおる","b":"治す","br":"なおす","ax":"指のけがが治った。","bx":"医師が患者のけがを治した。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"続く","ar":"つづく","b":"続ける","br":"つづける","ax":"暑い日が三日続いた。","bx":"私たちは練習を三日続けた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"届く","ar":"とどく","b":"届ける","br":"とどける","ax":"家に荷物が届いた。","bx":"配達員が家に荷物を届けた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"変わる","ar":"かわる","b":"変える","br":"かえる","ax":"打ち合わせの場所が変わった。","bx":"担当者が打ち合わせの場所を変えた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"増える","ar":"ふえる","b":"増やす","br":"ふやす","ax":"花壇の花が増えた。","bx":"園芸部が花壇の花を増やした。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"減る","ar":"へる","b":"減らす","br":"へらす","ax":"会議の回数が減った。","bx":"部長が会議の回数を減らした。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"割れる","ar":"われる","b":"割る","br":"わる","ax":"台所で皿が割れた。","bx":"私はうっかり皿を割った。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"折れる","ar":"おれる","b":"折る","br":"おる","ax":"風で木の枝が折れた。","bx":"庭師が細い枝を手で折った。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"切れる","ar":"きれる","b":"切る","br":"きる","ax":"古い糸が切れた。","bx":"私は古い糸をはさみで切った。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"破れる","ar":"やぶれる","b":"破る","br":"やぶる","ax":"封筒が破れた。","bx":"弟が封筒を破った。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"倒れる","ar":"たおれる","b":"倒す","br":"たおす","ax":"強い風で看板が倒れた。","bx":"作業員が安全のために看板を倒した。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"流れる","ar":"ながれる","b":"流す","br":"ながす","ax":"水路に水が流れた。","bx":"係の人が水路に水を流した。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"並ぶ","ar":"ならぶ","b":"並べる","br":"ならべる","ax":"机の上に白い皿が並んだ。","bx":"姉が机の上に白い皿を並べた。","result":["机の上に皿が並んでいます。","食事の準備で、机の上に皿が並べてあります。"],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"汚れる","ar":"よごれる","b":"汚す","br":"よごす","ax":"雨で靴が汚れた。","bx":"私は泥で靴を汚した。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"乾く","ar":"かわく","b":"乾かす","br":"かわかす","ax":"ベランダの洗濯物が乾いた。","bx":"私は乾燥機で洗濯物を乾かした。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"冷える","ar":"ひえる","b":"冷やす","br":"ひやす","ax":"冷蔵庫の麦茶が冷えた。","bx":"母が冷蔵庫で麦茶を冷やした。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"冷める","ar":"さめる","b":"冷ます","br":"さます","ax":"テーブルのスープが冷めた。","bx":"私はスープを少し冷ました。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"温まる","ar":"あたたまる","b":"温める","br":"あたためる","ax":"鍋の中のスープが温まった。","bx":"父が鍋でスープを温めた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"沸く","ar":"わく","b":"沸かす","br":"わかす","ax":"やかんのお湯が沸いた。","bx":"父がやかんでお湯を沸かした。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"焼ける","ar":"やける","b":"焼く","br":"やく","ax":"オーブンでパンが焼けた。","bx":"姉がオーブンでパンを焼いた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"煮える","ar":"にえる","b":"煮る","br":"にる","ax":"鍋の野菜が煮えた。","bx":"母が鍋で野菜を煮た。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"溶ける","ar":"とける","b":"溶かす","br":"とかす","ax":"コップの中の砂糖が溶けた。","bx":"私はお湯に砂糖を溶かした。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"育つ","ar":"そだつ","b":"育てる","br":"そだてる","ax":"庭の苗が大きく育った。","bx":"祖父が庭で苗を育てた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"曲がる","ar":"まがる","b":"曲げる","br":"まげる","ax":"細い針金が曲がった。","bx":"私は細い針金を手で曲げた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"沈む","ar":"しずむ","b":"沈める","br":"しずめる","ax":"小さな石が水に沈んだ。","bx":"私は小さな石を水に沈めた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"浮かぶ","ar":"うかぶ","b":"浮かべる","br":"うかべる","ax":"池に木の葉が浮かんだ。","bx":"子どもが池に木の葉を浮かべた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"外れる","ar":"はずれる","b":"外す","br":"はずす","ax":"上着のボタンが外れた。","bx":"私は上着のボタンを外した。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"抜ける","ar":"ぬける","b":"抜く","br":"ぬく","ax":"壁からくぎが抜けた。","bx":"大工が壁からくぎを抜いた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"逃げる","ar":"にげる","b":"逃がす","br":"にがす","ax":"鳥がかごから逃げた。","bx":"私はかごの鳥を逃がした。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"見つかる","ar":"みつかる","b":"見つける","br":"みつける","ax":"なくした鍵が見つかった。","bx":"姉がなくした鍵を見つけた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"伝わる","ar":"つたわる","b":"伝える","br":"つたえる","ax":"その気持ちが相手に伝わった。","bx":"私は相手にその気持ちを伝えた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"広がる","ar":"ひろがる","b":"広げる","br":"ひろげる","ax":"町にうわさが広がった。","bx":"誰かが町にうわさを広げた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"伸びる","ar":"のびる","b":"伸ばす","br":"のばす","ax":"ゴムが長く伸びた。","bx":"私は両手でゴムを伸ばした。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"縮む","ar":"ちぢむ","b":"縮める","br":"ちぢめる","ax":"洗ったセーターが縮んだ。","bx":"乾燥機でセーターを縮めてしまった。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"進む","ar":"すすむ","b":"進める","br":"すすめる","ax":"話し合いが順調に進んだ。","bx":"司会者が話し合いを進めた。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"},{"a":"揺れる","ar":"ゆれる","b":"揺らす","br":"ゆらす","ax":"風で木の枝が揺れた。","bx":"子どもが木の枝を揺らした。","result":[],"source":"JMdict [2026-12-04]；自他成对核验；例句为本书改写"}],"focus":[["旧话题","田中さんはこの町に住んでいます。","已经在聊田中；补充他住在哪里。","田中さん","この町に住んでいます"],["新焦点","田中さんがこの町に住んでいます。","回答谁住在这里；人名成为问题的答案。","だれ","田中さん"],["从句主语","田中さんが住んでいる町は静かです。","が在修饰语内部，整句谈论的是町。","田中さんが住んでいる","町は静かです"],["有意对比","コーヒーは飲みますが、お茶は飲みません。","两项已经摆上桌，分别评论，不是在找未知的喝茶人。","コーヒー","お茶"]],"space":[["に","駅に着きました。","落点","动作最后落在哪里；着く需要到达点。"],["で","駅で新聞を買いました。","舞台","把买报纸这个动作放进车站的范围里。"],["へ","駅へ向かいました。","朝向","强调往哪里走，不保证已经到达。"],["を","駅前の広場を歩きました。","经过","歩く前的を标经过的空间，不一定是被改变的对象。"],["から","家から歩きました。","起点","从家出发，至于走到哪里，这一句没有交代。"],["まで","駅まで歩きました。","界限","行走持续到车站；并不等同于任意动词后都用に。"]],"give":[["友人 → 我","给的人","友だちが私に本をくれました。","友人主动给，从我方看成送过来的好意。","友だち","私","くれる"],["友人 → 我","收的人","私は友だちに本をもらいました。","同一本书，主语改成接受帮助的我。","友だち","私","もらう"],["我 → 友人","给的人","私は友だちに本をあげました。","物品离开我方；友人是接受者。","私","友だち","あげる"],["老师 → 我","给的人","先生が私に本をくださいました。","尊重给书的老师，用くださる。","先生","私","くださる"],["老师 → 我","收的人","私は先生から本をいただきました。","抬高施惠方；から点明来源。","先生","私","いただく"],["友人 → 妹妹","给的人","友だちが妹に本をくれました。","妹妹是我的内圈；说话人站在妹妹一边。","友だち","妹","くれる"],["帮忙带路","接受好意","私は友だちに駅まで案内してもらいました。","东西换成行为，朋友做的是案内する。","友だち","私","てもらう"]],"voices":[["主动","学生が作文を読みました。","学生","作文","读的人是主语，读的内容用を。"],["直接被动","式で、作文は学生によって読み上げられました。","学生","作文","正式叙述把作文设为话题；によって标施事。"],["受害被动","私は弟に日記を読まれました。","弟","私","日记仍用を；受影响的我成为话题，不是被读的对象。"],["使役","先生は学生に作文を読ませました。","先生","学生","让学生读；及物动词的内容仍用を，执行者用に。"],["使役被动","学生は先生に作文を読まされました。","先生","学生","学生感到自己被要求读。完整形是読ませられました。"]],"keigo":{"行く":[["社長は明日、大阪へいらっしゃいます。","尊敬语","抬高做动作的社长。"],["明日、御社へ伺います。","谦让语Ⅰ","目的地是客户公司，尊重动作所向的人。"],["明日、会場へ行きます。","礼貌语","对同事用ます，不必把“会场”抬高。"],["明日、大阪へ行くよ。","家庭口语","与家人聊自己的行程，普通体就自然。"]],"食べる":[["社長はもう昼食を召し上がりました。","尊敬语","吃饭的人是社长，用召し上がる。"],["ごちそうをいただきました。","接受款待","在对方招待的情境，说的是领受这顿饭；别给所有食用动作硬套同一个受惠关系。"],["先ほど昼食を食べました。","礼貌语","只说明吃过午饭，没有特意抬高谁。"],["もう昼ご飯を食べたよ。","家庭口语","谈自家人吃饭，用日常词。"]],"言う":[["社長は明日出発するとおっしゃいました。","尊敬语","说话人是社长；不再叠上られる。"],["心よりお礼を申し上げます。","谦让语Ⅰ","把感谢的话说给对方，方向明确。"],["先ほど田中さんに言いました。","礼貌语","同事间说明已告知，不必套用申し上げる。"],["明日行くって言ったよ。","家庭口语","って引述家里的随口对话。"]],"見る":[["社長は資料をご覧になりました。","尊敬语","动作由社长做。"],["お送りいただいた資料を拝見しました。","谦让语Ⅰ","看对方送来的资料，礼貌指向对方。"],["今日の資料はもう見ました。","礼貌语","同事间确认普通材料。"],["その写真、もう見たよ。","家庭口语","亲近关系里不需要拝見する。"]],"知る":[["社長はその件をご存じです。","尊敬语","主语知道，用ご存じです。"],["その先生のことは以前から存じ上げております。","谦让语Ⅰ","我认识值得尊重的人；不要对无生命的事项一律用存じ上げる。"],["その変更は知っています。","礼貌语","知っている说已有的知识状态。"],["その話、知ってるよ。","家庭口语","知っている变为知ってる。"]],"する":[["社長が閉会の挨拶をなさいます。","尊敬语","动作由社长发出。"],["私からご説明します。","谦让语Ⅰ","説明直接朝向听众，用ご説明する。"],["私が準備をします。","礼貌语","对同事说明分工。"],["準備は私がするね。","家庭口语","没有敬意目标，语气亲近。"]]},"keigo_extra":[["谦让语Ⅱ／丁重语","来月、大阪へ参ります。","不是去拜访听话人；把己方行程对听话人郑重说出。","21"],["谦让语Ⅱ／丁重语","営業の田中と申します。","不是向某人“献上姓名”，而是向听话人郑重自我介绍。","21"],["谦让语Ⅱ／丁重语","その件は存じております。","对事情用存じる，对该人物可用存じ上げる。","29–30"],["谦让语Ⅱ／丁重语","私が準備いたします。","使己方的动作显得郑重，没有特别的动作所向。","21"],["美化语","夕食にお料理とお酒を用意しました。","料理、酒可以加お，使措辞雅致；不是把动作人升高。","16、24、32"],["外部来电","田中はただいま外出しております。","向客户说明我方负责人不在，不给自己一方套对外尊敬语。","21"],["需改写","社長がおっしゃいました。","不用おっしゃられました来给おっしゃる重复加敬意。","30、35"]],"conditions":[["反复规律","と","このボタンを押すと、画面が開きます。","每按一次就出现相同结果。想邀请对方，不使用这种规律句收尾。"],["所需条件","ば","時間があれば、もう一度確認してください。","有时间是状态条件，后项可以是请求；并非所有ば都禁止意志表达。"],["一次发现","たら","窓を開けたら、雪が降っていました。","先开窗，再发现外面的情况，顺序不能倒置。"],["接话建议","なら","京都へ行くなら、出発前に宿を予約したほうがいいです。","先接受对方“去京都”的打算；建议的订房反而发生在出发前。"]],"reading":[{"name":"中心名词也能收句","src":"日语长句难句的攻坚技巧.pdf · 物理第1页","source_file":"日语长句难句的攻坚技巧","page":1,"parts":[["小学三年生の","谁的／哪类","修饰子ども，不是修饰母親。"],["子どもを毎日プールに連れてきている","连体从句","母親是带孩子来的动作人，关系从句没有重复母親が。"],["母親の","内层名词","前面的动作说明是哪位母亲。"],["話。","中心名词","这是以名词结束的片段，不要硬找一个不存在的句末动词。"]],"core":"母親の話。","zh":"这是一位母亲的故事。她每天带着上小学三年级的孩子来游泳池。","text":"小学三年生の子どもを毎日プールに連れてきている母親の話。"},{"name":"从并列动作找到句末","src":"日语高级阅读理解训练75篇.pdf · 物理第25页，已校验恢复文本流","source_file":"日语高级阅读理解训练75篇","page":25,"parts":[["驚いた仲間の喜びの声がボールよりも高く舞いあがり、","前一分句","声が是前半句主语，舞いあがり中止后连接下一分句。"],["黄色い野球帽をかぶった","连体从句","紧贴子，说明是哪一个孩子。"],["子は","后半话题","变了主角，不是欢呼声去报告。"],["身を反らして大声で","姿势与方式","向后仰着身子，大声地。"],["報告した。","句末谓语","最后的主判断是“孩子报告了”。"]],"core":"子は報告した。","zh":"伙伴们惊喜的欢呼比球飞得还高，戴黄棒球帽的孩子向后一仰，大声报起信来。","text":"驚いた仲間の喜びの声がボールよりも高く舞いあがり、黄色い野球帽をかぶった子は身を反らして大声で報告した。"}],"onom":[["さらさら","0","质地","髪がさらさらしています。","发丝干爽顺滑，没有黏在一起。","触感"],["ざらざら","2","质地","この紙はざらざらしています。","纸面粗糙，手指会碰到颗粒。","触感"],["ころころ","0","动作","どんぐりがころころ転がりました。","小巧的物体轻快滚动。","滚动"],["ごろごろ","2","动作","大きな岩がごろごろ転がりました。","较大物体滚动的重量感；也能表示懒散地躺着，须看语境。","滚动"],["ぴかぴか","1","状态","磨いた靴がぴかぴかです。","明亮、洁净而有光泽。","光感"],["ぎらぎら","2","状态","真夏の太陽がぎらぎら照っています。","光线强得刺眼，语气比ぴかぴか更强。","光感"],["どきどき","2","感情","発表の前はどきどきします。","心跳加快，紧张或期待。","心跳"],["わくわく","0","感情","明日の旅行が楽しみで、わくわくしています。","期待使人兴奋，不必有害怕。","期待"],["しとしと","0","声音","雨がしとしと降っています。","细雨静静地下。","雨声"],["ざあざあ","2","声音","外では雨がざあざあ降っています。","持续的强降雨，声音大。","雨声"],["ぐっすり","2","状态","昨夜はぐっすり眠れました。","睡得熟，不是声音更响；促音表现程度。","睡眠"]],"register":[["开店消息","明日、新しい店が開くんだって。","明日、新しい店が開くそうです。","新店舗は明日開店するという。","んだって／そうです／という：都保留“传来的消息”，正式度不同。"],["工程结束","駅前の工事、もう終わっちゃったよ。","駅前の工事はもう終わりました。","駅前の工事はすでに完了した。","ちゃった含完结、可能带意外；新闻只留可报道的事实，不传说话人的心情。"],["道路维修","今、駅前で道路を直してるよ。","今、駅前で道路を直しています。","現在、駅前で道路の補修が行われている。","てる补回ている；新闻改用补修及被动态，聚焦事件。"],["必须登记","参加するなら、先に申し込まなきゃ。","参加するには、事前に申し込む必要があります。","参加には事前の申し込みが必要だ。","なきゃ省略义务后项；正式语域把必要条件说全。"]],"assembly":[["辞书形","出発する","前に","出発する前に、切符を確認しました。","出发之前","先做的是后项；这里不能把出发写成过去式。"],["た形","読んだ","ことがある","この小説を読んだことがあります。","曾有过的经历","経験的时间先于当前，用た形。"],["ない形","忘れない","うちに","忘れないうちに、住所をメモしました。","趁还没有……","不会忘的状态还维持时先记下来。"],["名词＋の","授業の","前に","授業の前に、黒板を消しました。","上课前","名前だけでは接续不完整，时间名词前用の连接。"],["普通形","雨が降る","かもしれない","午後は雨が降るかもしれません。","也许","说话人留下可能性，没有断言。"],["て形","手を洗って","から","手を洗ってから、ご飯を食べました。","先……再……","这是动作顺序，不是原因から。"],["未然形","引き受け","ざるを得ない","代わりの人がいないので、仕事を引き受けざるを得ません。","不得不","一段动词去る接ざる。する用せざる，不用しざる。"],["名词","本日","をもって","本日をもって、受付を終了します。","以此为界","正式通告用语，口语约朋友不必用这种语域。"]],"timeline":[["ておく","准备","発表の前に資料を印刷しておきます。","在将来的用处之前，先完成准备。","-1"],["てみる","试做","まず一枚だけ印刷してみます。","实际做一次，看看结果，不是字面“看”。","0"],["てしまう","完成／意外","古い版を全部印刷してしまいました。","已经全部印完，旧版本让语境带出懊恼。","1"],["ていく","由今往后","これから利用者は増えていくでしょう。","站在现在，追踪未来的变化。","2"],["てくる","过去走近现在","ここ数年、利用者が増えてきました。","把一段变化跟到现在，而不是向外看。","-2"]],"source_notes":{"pitch":"NHK16・双键及声调记录 / 大辞泉、新明解异说","pairs":"JMdict 自他属性双向核验；本书原创情境句","focus":"深入浅出剖析日语助词.pdf、日语格助词全部学习笔记.pdf；对照场景为本书设计","give":"文化審議会《敬語の指針》物理页18、20；按给与人视角改写","keigo":"文化審議会《敬語の指針》物理页16–21、24、27–32；情境为本书改写，非官方原句","reading":"物理页号与逐页日志核对，保留原句文字","onom":"surasura 擬声語／日语大辞书条目；例句为本书编写","register":"日剧中的常见句子总结.doc 与书面改写对照；示范为本书编写","assembly":"蓝宝书、日本語文型辞典；接续以当前构式的意义为限","timeline":"標準日本語与表现文型辞典；时间线为教学示意"},"keigoTable":[{"row":1,"base":"する","respect_in_image":"なさる、される","humble_in_image":"（自分が一方的に行う行為の場合）いた〔原图后半截断〕／（相手からの許可や好意により恩恵を受ける行為の場合）させていただく","polite_in_image":"します","source":"常用日语敬语30句一览表.png","page":1,"note":"原图缺字。文化審議会《敬語の指針》物理 p21 将「いたす」列为謙譲語Ⅱ；「させていただく」还须看许可与受益，不能机械替换。"},{"row":2,"base":"言う","respect_in_image":"おっしゃる、言われる","humble_in_image":"申す、申し上げる","polite_in_image":"言います","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":3,"base":"行く","respect_in_image":"いらっしゃる、おいでになる","humble_in_image":"うかがう、参る","polite_in_image":"行きます","source":"常用日语敬语30句一览表.png","page":1,"note":"伺う尊重所去一方，参る则向听者郑重陈述。"},{"row":4,"base":"来る","respect_in_image":"いらっしゃる、おいでになる、見える、お越しになる","humble_in_image":"参る、伺う","polite_in_image":"来ます","source":"常用日语敬语30句一览表.png","page":1,"note":"伺う带有拜访对象，不是来る的一律对译。"},{"row":5,"base":"知る","respect_in_image":"お知りになる、ご存じだ","humble_in_image":"存じる、存じ上げる、承知する","polite_in_image":"知っています","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":6,"base":"食べる","respect_in_image":"召し上がる、おあがりになる","humble_in_image":"いただく、頂戴する","polite_in_image":"食べます","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":7,"base":"いる","respect_in_image":"いらっしゃる、おいでになる","humble_in_image":"おる","polite_in_image":"います","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":8,"base":"見る","respect_in_image":"ご覧になる","humble_in_image":"拝見する","polite_in_image":"見ます","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":9,"base":"聞く","respect_in_image":"お聞きになる","humble_in_image":"拝聴する、うかがう","polite_in_image":"聞きます","source":"常用日语敬语30句一览表.png","page":1,"note":"听讲话可用拝聴する；问事或听取则依对象选择伺う。"},{"row":10,"base":"座る","respect_in_image":"お掛けになる","humble_in_image":"お座りする、座らせていただく","polite_in_image":"座ります","source":"常用日语敬语30句一览表.png","page":1,"note":"不能将自坐一律说成お座りする。通常说座ります；受许就座时可说座らせていただきます。"},{"row":11,"base":"会う","respect_in_image":"お会いになる、会われる","humble_in_image":"お目にかかる","polite_in_image":"会います","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":12,"base":"伝える","respect_in_image":"お伝えになる","humble_in_image":"申し伝える","polite_in_image":"伝えます","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":13,"base":"わかる","respect_in_image":"おわかりになる、ご理解いただく","humble_in_image":"かしこまる、承知する","polite_in_image":"わかりました","source":"常用日语敬语30句一览表.png","page":1,"note":"ご理解いただく是“请对方理解／得到对方理解”，并非わかる的通用尊敬形。"},{"row":14,"base":"読む","respect_in_image":"お読みになる","humble_in_image":"拝読する","polite_in_image":"読みます","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":15,"base":"与える","respect_in_image":"くださる、お与えになる","humble_in_image":"差し上げる","polite_in_image":"あげます","source":"常用日语敬语30句一览表.png","page":1,"note":"くださる带有朝说话人一方给予的视点。"},{"row":16,"base":"受け取る","respect_in_image":"お受け取りになる","humble_in_image":"賜る、頂戴する、拝受する","polite_in_image":"受けとります","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":17,"base":"利用する","respect_in_image":"ご利用になる","humble_in_image":"利用させていただく","polite_in_image":"利用します","source":"常用日语敬语30句一览表.png","page":1,"note":"不能因为礼貌而在无许可／受益语境下一律改成させていただく。"},{"row":18,"base":"思う","respect_in_image":"お思いになる、おぼし召す","humble_in_image":"存じる、拝察する","polite_in_image":"思います","source":"常用日语敬语30句一览表.png","page":1,"note":"拝察する指揣度对方情形，不能覆盖所有「思う」。"},{"row":19,"base":"買う","respect_in_image":"お買いになる、お求めになる","humble_in_image":"買わせていただく","polite_in_image":"買います","source":"常用日语敬语30句一览表.png","page":1,"note":"無许可或受益语境可说購入いたします，避免过用させていただく。"},{"row":20,"base":"考える","respect_in_image":"お考えになる、ご高察なさる","humble_in_image":"拝察する、検討いたします","polite_in_image":"考えます","source":"常用日语敬语30句一览表.png","page":1,"note":"拝察する不是所有思考活动的谦让形式。"},{"row":21,"base":"待つ","respect_in_image":"お待ちになる、お待ちくださる","humble_in_image":"お待ちする","polite_in_image":"待ちます","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":22,"base":"帰る","respect_in_image":"お帰りになる、帰られる","humble_in_image":"おいとまする","polite_in_image":"帰ります","source":"常用日语敬语30句一览表.png","page":1,"note":"おいとまする表示从拜访处告辞，不是泛指回家。"},{"row":23,"base":"家","respect_in_image":"御宅（おんたく）","humble_in_image":"拙宅（せったく）","polite_in_image":"—","source":"常用日语敬语30句一览表.png","page":1,"note":"图中御宅（おんたく）须与日常常见お宅（おたく）区别。"},{"row":24,"base":"会社","respect_in_image":"貴社（きしゃ）　御社（おんしゃ）","humble_in_image":"弊社（へいしゃ）","polite_in_image":"—","source":"常用日语敬语30句一览表.png","page":1,"note":"商务书面常用貴社，口头常用御社。"},{"row":25,"base":"店","respect_in_image":"貴店（きてん）","humble_in_image":"弊店（へいてん）","polite_in_image":"—","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":26,"base":"銀行","respect_in_image":"貴行（きこう）","humble_in_image":"弊行（へいこう）","polite_in_image":"—","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":27,"base":"学校","respect_in_image":"貴校（きこう）","humble_in_image":"弊校（へいこう）","polite_in_image":"—","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":28,"base":"新聞","respect_in_image":"貴紙（きし）","humble_in_image":"弊紙（へいし）・小紙（しょうし）","polite_in_image":"—","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":29,"base":"雑誌","respect_in_image":"貴誌（きし）","humble_in_image":"弊誌（へいし）・小誌（しょうし）","polite_in_image":"—","source":"常用日语敬语30句一览表.png","page":1,"note":""},{"row":30,"base":"地位","respect_in_image":"貴職（きしょく）","humble_in_image":"小職（しょうしょく）","polite_in_image":"—","source":"常用日语敬语30句一览表.png","page":1,"note":"貴職・小職有正式身份语境，不是地位一词的万能敬称。"}],"kanjiSeed":[{"term":"駅","reading":"エキ","on":["エキ"],"kun":[],"strokes":14,"grade":"3","source":"常用汉字表·物理第16页／KANJIDIC [2026-338]","officialReadings":["エキ"],"officialExamples":["駅長，駅伝，貨物駅"],"officialPage":16,"chapter":25,"oldJlpt":"4","en":"station","parts":["馬","尺"],"radical":"馬","simplified":"驿","ja":"うまや。街道において替えの馬などをおいた場所。宿場。","zh":"駅 （三年級漢字，新字体汉字，旧字体形式驛）","wordIndexes":[5812,746],"examples":[{"term":"駅前","reading":"えきまえ","pitch":[3,0],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":5812},{"term":"駅","reading":"えき","pitch":[1],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":746}]},{"term":"休","reading":"キュウ","on":["キュウ"],"kun":["やす.む","やす.まる","やす.める"],"strokes":6,"grade":"1","source":"常用汉字表·物理第35页／KANJIDIC [2026-338]","officialReadings":["キュウ","やすむ","やすまる","やすめる"],"officialExamples":["休止，休憩，定休","休む，休み","休まる","休める，気休め"],"officialPage":35,"chapter":25,"oldJlpt":"4","en":"rest / day off / retire","parts":["亻","木"],"radical":"人","ja":"やすむ、やすまる、やすめる","wordIndexes":[1090,2401,2443],"examples":[{"term":"休む","reading":"やすむ","pitch":[2],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":1090},{"term":"休み","reading":"やすみ","pitch":[3],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":2401}]},{"term":"橋","reading":"キョウ","on":["キョウ"],"kun":["はし"],"strokes":16,"grade":"3","source":"常用汉字表·物理第39页／KANJIDIC [2026-338]","officialReadings":["キョウ","はし"],"officialExamples":["橋脚，鉄橋，歩道橋","橋，丸木橋"],"officialPage":39,"chapter":25,"oldJlpt":"2","en":"bridge","parts":["木","喬"],"radical":"木","simplified":"桥","ja":"はし。特に真ん中の盛り上がった橋。","wordIndexes":[129,8407,7790],"examples":[{"term":"橋","reading":"はし","pitch":[2],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":129},{"term":"大橋","reading":"おおはし","pitch":[1],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":8407}]},{"term":"経","reading":"ケイ","on":["ケイ","キョウ","キン"],"kun":["へ.る","た.つ","たていと","はか.る","のり"],"strokes":11,"grade":"5","source":"常用汉字表·物理第44页／KANJIDIC [2026-338]","officialReadings":["ケイ","キョウ","へる"],"officialExamples":["経費，経済，経験","経文，お経，写経","経る"],"officialPage":44,"chapter":25,"oldJlpt":"2","en":"sutra / longitude / pass thru","parts":["糸","圣"],"radical":"糸","simplified":"经","ja":"縦糸。","wordIndexes":[396,786,1524],"examples":[{"term":"経済","reading":"けいざい","pitch":[1],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":396},{"term":"経験","reading":"けいけん","pitch":[0],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":786}]},{"term":"語","reading":"ゴ","on":["ゴ"],"kun":["かた.る","かた.らう"],"strokes":14,"grade":"2","source":"常用汉字表·物理第51页／KANJIDIC [2026-338]","officialReadings":["ゴ","かたる","かたらう"],"officialExamples":["語学，新語，国語","語る，物語","語らう，語らい"],"officialPage":51,"chapter":25,"oldJlpt":"4","en":"word / speech / language","parts":["言","吾"],"radical":"言","simplified":"语","ja":"語り合う。話してきかせる","zh":"語 （二年級漢字）","wordIndexes":[739,1662,3945],"examples":[{"term":"語る","reading":"かたる","pitch":[0],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":739},{"term":"物語","reading":"ものがたり","pitch":[3],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":1662}]},{"term":"広","reading":"コウ","on":["コウ"],"kun":["ひろ.い","ひろ.まる","ひろ.める","ひろ.がる","ひろ.げる"],"strokes":5,"grade":"2","source":"常用汉字表·物理第52页／KANJIDIC [2026-338]","officialReadings":["コウ","ひろい","ひろまる","ひろめる","ひろがる","ひろげる"],"officialExamples":["広大，広言，広義","広い，広場，広々と","広まる","広める","広がる，広がり","広げる"],"officialPage":52,"chapter":25,"oldJlpt":"3","en":"wide / broad / spacious","parts":["广","厶"],"radical":"广","simplified":"广","ja":"ひろい、ひろさ、ひろがる、ひろげる。","zh":"寬，廣闊","wordIndexes":[586,102,103],"examples":[{"term":"広い","reading":"ひろい","pitch":[2],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":586},{"term":"広がる","reading":"ひろがる","pitch":[0],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":102}]},{"term":"紙","reading":"シ","on":["シ"],"kun":["かみ"],"strokes":10,"grade":"2","source":"常用汉字表·物理第66页／KANJIDIC [2026-338]","officialReadings":["シ","かみ"],"officialExamples":["紙面，用紙，新聞紙","紙，紙くず，厚紙"],"officialPage":66,"chapter":25,"oldJlpt":"3","en":"paper","parts":["糸","氏"],"radical":"糸","simplified":"纸","ja":"かみ。","wordIndexes":[8408,1829,116],"examples":[{"term":"新聞紙","reading":"しんぶんし","pitch":[3],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":8408},{"term":"紙","reading":"かみ","pitch":[2],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":1829}]},{"term":"図","reading":"ズ","on":["ズ","ト"],"kun":["え","はか.る"],"strokes":7,"grade":"2","source":"常用汉字表·物理第87页／KANJIDIC [2026-338]","officialReadings":["ズ","ト","はかる"],"officialExamples":["図画，図表，地図","図書，意図，壮図","図る"],"officialPage":87,"chapter":25,"oldJlpt":"3","en":"map / drawing / plan","parts":["囗","⺍","乂"],"radical":"囗","simplified":"图","ja":"ものの位置や関係を抽象化し、平面上に記したもの。","wordIndexes":[459,1594,2303],"examples":[{"term":"図る","reading":"はかる","pitch":[2],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":459},{"term":"図書","reading":"としょ","pitch":[1],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":1594}]},{"term":"転","reading":"テン","on":["テン"],"kun":["ころ.がる","ころ.げる","ころ.がす","ころ.ぶ","まろ.ぶ","うたた","うつ.る","くる.めく"],"strokes":11,"grade":"3","source":"常用汉字表·物理第115页／KANJIDIC [2026-338]","officialReadings":["テン","ころがる","ころげる","ころがす","ころぶ"],"officialExamples":["転出，回転，運転","転がる","転げる","転がす","転ぶ"],"officialPage":115,"chapter":25,"oldJlpt":"3","en":"revolve / turn around / change","parts":["車","云"],"radical":"車","simplified":"转","ja":"ころがる、ころがす、まわる。","wordIndexes":[1157,1908,2183],"examples":[{"term":"運転","reading":"うんてん","pitch":[0],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":1157},{"term":"転がる","reading":"ころがる","pitch":[0],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":1908}]},{"term":"読","reading":"ドク","on":["ドク","トク","トウ"],"kun":["よ.む","-よ.み"],"strokes":14,"grade":"2","source":"常用汉字表·物理第120页／KANJIDIC [2026-338]","officialReadings":["ドク","トク","トウ","よむ"],"officialExamples":["読書，音読，購読","読本","読点，句読点","読む，読み"],"officialPage":120,"chapter":25,"oldJlpt":"4","en":"read","parts":["言","売"],"radical":"言","simplified":"读","ja":"よむ。文章を一句一句区切りながら、声に出すこと。","zh":"閱讀，朗讀；(とう) 片語、句子的一部分","wordIndexes":[431,4238,6610],"examples":[{"term":"読む","reading":"よむ","pitch":[1],"pitchSource":"NHK","wordIndex":431},{"term":"読書","reading":"どくしょ","pitch":[1],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":4238}]},{"term":"聞","reading":"ブン","on":["ブン","モン"],"kun":["き.く","き.こえる"],"strokes":14,"grade":"2","source":"常用汉字表·物理第137页／KANJIDIC [2026-338]","officialReadings":["ブン","モン","きく","きこえる"],"officialExamples":["新聞，風聞，見聞","聴聞，前代未聞","聞く，人聞き","聞こえる，聞こえ"],"officialPage":137,"chapter":25,"oldJlpt":"4","en":"hear / ask / listen","parts":["門","耳"],"radical":"耳","simplified":"闻","ja":"きく。","wordIndexes":[192,629,114],"examples":[{"term":"聞く","reading":"きく","pitch":[0],"pitchSource":"アクセント辞典","wordIndex":192},{"term":"聞こえる","reading":"きこえる","pitch":[0],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":629}]},{"term":"明","reading":"メイ","on":["メイ","ミョウ","ミン"],"kun":["あ.かり","あか.るい","あか.るむ","あか.らむ","あき.らか","あ.ける","-あ.け","あ.く","あ.くる","あ.かす"],"strokes":8,"grade":"2","source":"常用汉字表·物理第147页／KANJIDIC [2026-338]","officialReadings":["メイ","ミョウ","あかり","あかるい","あかるむ","あからむ","あきらか","あける","あく","あくる","あかす"],"officialExamples":["明暗，説明，鮮明","明日，光明，灯明","明かり，薄明かり","明るい，明るさ","明るむ","明らむ","明らかだ","明ける，夜明け","明く","明くる日，明くる朝","明かす，種明かし"],"officialPage":147,"chapter":25,"oldJlpt":"3","en":"bright / light","parts":["日","月"],"radical":"日","ja":"あかるい。","zh":"明 （二年級漢字）","wordIndexes":[449,698,1446],"examples":[{"term":"説明","reading":"せつめい","pitch":[0],"pitchSource":"NHK日本語発音アクセント新辞典","wordIndex":449},{"term":"明日","reading":"あした","pitch":[0,3],"pitchSource":"アクセント辞典","wordIndex":698}]}]};
  const forms = ['ます形','ない形','辞書形','て形','た形','可能形','意志形','命令・禁止形','ば形','被动形','使役形','使役被动形'];
  const kanaRows = {う:'わいうえお',く:'かきくけこ',ぐ:'がぎぐげご',す:'さしすせそ',つ:'たちつてと',ぬ:'なにぬねの',ぶ:'ばびぶべぼ',む:'まみむめも',る:'らりるれろ'};
  const labs = [
    ['东京声调听辨仪','选一个词，观察词后的「が」；它能显出孤立词不容易听出的下降。'],
    ['动词活用机','先选动词，再转动到需要的形态。高亮的是发生变化的词尾。'],
    ['话题与焦点聚光灯','换一个提问方式，看看「は」与「が」分别把注意力放在哪里。'],
    ['格助词空间场','保持车站这个场景不变，换助词，看地点担当什么角色。'],
    ['自他动词对照台','同一件事，可以拍它发生的样子，也可以拍谁动了手。'],
    ['て形・た形音便台','先看辞书形，再沿滑轨走两步，听词尾怎样接到て或た。'],
    ['授受视角雷达','先找谁给谁，再看说话人从给的一方还是收的一方叙述。'],
    ['语态视角翻转台','移动视角，跟踪执行者、受影响者，以及标记他们的助词。'],
    ['敬语场景转换机','选一个动作，再决定谁在做、这句话说给谁听。'],
    ['条件句决策树','根据场景作出选择。这里比较最能保留当前意图的一条路线。'],
    ['长句括号手术台','拖动剥离层级，把修饰块从原句分开，直到露出句子主干。'],
    ['汉字音训・部件台','先拆字形，再切换音训读；点例词听到的才是它在词中的读法。'],
    ['拟声拟态体感矩阵','在相同场景里对比声音的质感。清浊是线索，不是翻译公式。'],
    ['口语与书面变身器','切换关系和媒介，保留核心事实，比较缩约、语尾和用词。'],
    ['文型接续拼装台','按表达意图挑选左半块，拼到右侧构式，再验证接续。'],
    ['补助动词时间轴','以“现在”为参照点，看动作是提前准备、试做，还是沿时间变化。']
  ];
  function esc(value) {return String(value ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function typeOfVerb(word,type) {
    const cls = String(type || '');
    if (/カ[変变]|来[るる]|不规则.*来/i.test(cls) || word==='来る' || word==='くる') return 'カ変';
    if (/サ[変变]|する|suru/i.test(cls) || word.endsWith('する')) return 'サ変';
    if (/一段|ichidan|^(v1|2)$/i.test(cls)) return '一段';
    return '五段';
  }
  function conjugate(term,type,reading) {
    const w=String(term || '').trim(), r=String(reading || '');
    if (!w) return {};
    const cls=typeOfVerb(w,type), last=w.slice(-1), stem=w.slice(0,-1);
    let f;
    if (cls==='サ変') {
      const isZuru=w.endsWith('ずる') || w.endsWith('じる') && /サ[変变]/.test(type || '');
      if (isZuru) {
        const base=w.slice(0,-2);
        f=['じます','じない',w.slice(-2),'じて','じた','じられる','じよう','じろ／'+w+'な','ずれば','じられる','じさせる','じさせられる'].map(s=>base+s);
      } else {
        const base=w.endsWith('する') ? w.slice(0,-2) : w;
        f=['します','しない','する','して','した','できる','しよう','しろ／'+base+'するな','すれば','される','させる','させられる'].map(s=>base+s);
        if (/^[一-龯々]$/.test(base) || ['と','ように','ことに'].includes(base)) f[5]=base+'することができる';
        if (['愛','属','察','欲','罰'].includes(base)) f[1]=base+'さない';
      }
    } else if (cls==='カ変') {
      const kanji=w.includes('来'),base=w.endsWith('来る') || w.endsWith('くる') ? w.slice(0,-2) : '';
      const inf=kanji?['来ます','来ない','来る','来て','来た','来られる','来よう','来い','来れば','来られる','来させる','来させられる']:['きます','こない','くる','きて','きた','こられる','こよう','こい','くれば','こられる','こさせる','こさせられる'];
      f=inf.map(s=>base+s); f[7]+='／'+f[2]+'な';
    } else if (cls==='一段') {
      f=['ます','ない','る','て','た','られる','よう','ろ','れば','られる','させる','させられる'].map(s=>stem+s); f[7]+='／'+w+'な';
    } else {
      const row=kanaRows[last];
      if (!row) return {};
      const godanTe=(/([行逝往]く|いく|ゆく)$/.test(w) || (r==='いく' && w.endsWith('く'))) ? 'って' : ({く:'いて',ぐ:'いで',す:'して',う:'って',つ:'って',る:'って',ぬ:'んで',ぶ:'んで',む:'んで'}[last]);
      const stemI = /(?:いらっしゃる|おっしゃる|くださる|なさる|ござる)$/.test(w) ? 'い' : row[1];
      f=[stem+stemI+'ます',stem+row[0]+'ない',w,stem+godanTe,stem+godanTe.replace(/て$/,'た').replace(/で$/,'だ'),stem+row[3]+'る',stem+row[4]+'う',stem+row[3]+'／'+w+'な',stem+row[3]+'ば',stem+row[0]+'れる',stem+row[0]+'せる',stem+row[0]+'せられる'];
      if (w==='ある'||w==='有る'||w==='在る') { f[1]='ない';f[5]='あり得る'; }
      if (['問う','乞う','請う','恋う'].includes(w)) { f[3]=stem+'うて'; f[4]=stem+'うた'; }
      if (/(いらっしゃる|おっしゃる|くださる|なさる)$/.test(w)) f[7]=stem+'い／'+w+'な';
    }
    return Object.fromEntries(forms.map((k,i)=>[k,f[i]]));
  }
  const verbChoices = [['書く','五段','かく'],['読む','五段','よむ'],['泳ぐ','五段','およぐ'],['話す','五段','はなす'],['買う','五段','かう'],['待つ','五段','まつ'],['死ぬ','五段','しぬ'],['遊ぶ','五段','あそぶ'],['行く','五段','いく'],['食べる','一段','たべる'],['見る','一段','みる'],['起きる','一段','おきる'],['来る','カ変','くる'],['する','サ変','する'],['勉強する','サ変','べんきょうする'],['帰る','五段','かえる'],['走る','五段','はしる'],['知る','五段','しる'],['切る','五段','きる'],['入る','五段','はいる'],['滑る','五段','すべる'],['焦る','五段','あせる']];
  const focusPrompts=['田中さんは、どこに住んでいますか。','だれがこの町に住んでいますか。','どんな町ですか。','どちらを飲みますか。'];
  const onbin = [['書く','く','いて','いた','い音便'],['泳ぐ','ぐ','いで','いだ','い音便・浊音'],['買う','う','って','った','促音便'],['待つ','つ','って','った','促音便'],['取る','る','って','った','促音便'],['死ぬ','ぬ','んで','んだ','拨音便'],['遊ぶ','ぶ','んで','んだ','拨音便'],['読む','む','んで','んだ','拨音便'],['話す','す','して','した','す → し＋て'],['行く','く','って','った','行く是例外']];
  function mount(container,id,ctx={}) {
    id=Number(id);
    if (!container || !(id>=1 && id<=16)) return;
    const state={i:0,mode:0,step:0,choice:-1,blind:false,reveal:false,quiz:0,word:'',keigo:0,keigoTab:0,cat:0,table:0,unit:0,level:0};
    const jp=(s)=>typeof ctx.jp==='function'?ctx.jp(String(s)):esc(s);
    const unique='lb'+id+'-'+String((mount.serial=(mount.serial||0)+1));
    const ctxs={jp,state,ctx,id,unique,audio:new Map()};
    container.classList.add('kotoba-lab-host');
    container.dataset.labId=String(id);
    function render(full=true) {
      ctxs.audio.clear();
      const oldFocus=document.activeElement;
      const focusKey=oldFocus && container.contains(oldFocus) ? oldFocus.getAttribute('data-lb-key') : null;
      const focusVal=oldFocus && oldFocus.getAttribute ? oldFocus.getAttribute('data-lb-val') : null;
      const v=views[id-1](ctxs);
      if (full || !container.querySelector('.lb-scene')) {
        container.innerHTML='<section class="lb-shell"><div class="lb-head"><div class="lb-glyph" aria-hidden="true">'+gIcons[id-1]+'</div><div><h3>'+esc(labs[id-1][0])+'</h3><p>'+esc(labs[id-1][1])+'</p></div></div><div class="lb-tools">'+v.tools+'</div><div class="lb-scene"></div></section>';
      }
      container.querySelector('.lb-scene').innerHTML= v.scene + (v.result || '') + (v.tip ? '<div class="lb-tip">'+esc(v.tip)+'</div>' : '');window.Kotoba.adaptLabs?.(container);
      if(full && focusKey) {
        const match=Array.from(container.querySelectorAll('[data-lb-key]')).find(el=>el.getAttribute('data-lb-key')===focusKey && el.getAttribute('data-lb-val')===focusVal);
        if(match && typeof match.focus==='function') match.focus({preventScroll:true});
      }
    }
    function handle(key,val,isRange=false) {
      const n=Number(val);
      if (key==='audio') { const a=ctxs.audio.get(val); if (a && typeof ctx.speak==='function') ctx.speak(a[0],a[1] || undefined); return; }
      if (key==='listen') { const a=material.pitch[state.quiz===0 ? 3 : 4]; if(typeof ctx.speak==='function')ctx.speak(a.term,a.reading); return; }
      if (key==='challenge') { state.blind=!state.blind; state.choice=-1;state.reveal=false;state.quiz=state.quiz?0:1; }
      else if(key==='nextQuiz'){state.quiz=state.quiz?0:1;state.choice=-1;state.reveal=false;}
      else if(key==='answer'){state.choice=n;state.reveal=true;}
      else if(key==='check'){state.reveal=true;}
      else if(key==='i'){state.i=n;state.choice=-1;state.reveal=false;state.step=0;if(id===5)state.unit=0;}
      else if(key==='mode'){state.mode=n;state.reveal=false;}
      else if(key==='step'){state.step=n;}
      else if(key==='choice'){state.choice=n;state.reveal=false;}
      else if(key==='assemblyChoice'){state.choice=n-1;state.reveal=false;}
      else if(key==='cat'){state.cat=n;state.i=0;state.choice=-1;state.reveal=false;}
      else if(key==='table'){state.table=n;}
      else if(key==='keigoTab'){state.keigoTab=n;}
      else if(key==='keigo'){state.keigo=n;}
      else if(key==='unit'){state.unit=n;state.choice=-1;state.reveal=false;}
      else return;
      render(!isRange);
      if(isRange) container.querySelectorAll('button[data-lb-key="'+key+'"]').forEach(b=>{const on=Number(b.dataset.lbVal)===n;b.setAttribute('aria-pressed',String(on));b.classList.toggle('is-on',on);});
    }
    container.onclick=e=>{const b=e.target.closest?.('[data-lb-key]');if(!b || !container.contains(b) || /SELECT|INPUT/.test(b.tagName))return;handle(b.dataset.lbKey,b.dataset.lbVal);};
    container.onchange=e=>{if(e.target.matches('select[data-lb-key]'))handle(e.target.dataset.lbKey,e.target.value);};
    container.oninput=e=>{if(e.target.matches('input[type="range"][data-lb-key]')){e.target.setAttribute('aria-valuetext',e.target.value);handle(e.target.dataset.lbKey,e.target.value,true);}};
    container.onkeydown=e=>{if ((e.key==='Enter'||e.key===' ') && e.target.tagName.toLowerCase()==='g' && e.target.dataset.lbKey){e.preventDefault();handle(e.target.dataset.lbKey,e.target.dataset.lbVal);}};
    render();
  }
  const gIcons=['拍','活','焦','格','対','便','授','態','敬','岐','解','字','音','話','型','時'];
  function sel(label,key,options,val){return '<label class="lb-select"><span>'+esc(label)+'</span><select data-lb-key="'+key+'">'+options.map((x,i)=>'<option value="'+i+'"'+(i===val?' selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label>';}
  function btn(key,n,s,active=false,cls=''){return '<button type="button" class="lb-btn '+cls+(active?' is-on':'')+'" data-lb-key="'+key+'" data-lb-val="'+esc(n)+'" aria-pressed="'+active+'">'+esc(s)+'</button>';}
  function seg(key,options,val){return '<div class="lb-seg">'+options.map((x,i)=>btn(key,i,x,i===val)).join('')+'</div>';}
  function range(key,n,max,label){return '<label class="lb-range"><span>'+esc(label)+'</span><input type="range" min="0" max="'+max+'" step="1" value="'+n+'" aria-label="'+esc(label)+'" data-lb-key="'+key+'"></label>';}
  function note(source,s){return '<div class="lb-source">'+(s ? esc(s)+' · ' : '')+esc(source)+'</div>';}
  function speak(c,text,reading,explicit){const k='a'+c.audio.size;c.audio.set(k,[text,reading]);const tag=typeof c.ctx.audioLabel==='function'?String(c.ctx.audioLabel(text,reading)||'').replace(/<[^>]+>/g,''):'';return '<button class="lb-sound" type="button" data-lb-key="audio" data-lb-val="'+k+'" aria-label="'+esc('朗读 '+text)+'"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z M15 9q3 3 0 6 M18 6q6 6 0 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'+esc(explicit||tag||'朗读')+'</button>';}
  function result(c,title,s,help,source,rd){return '<div class="lb-result"><div class="lb-result-line"><div><span class="lb-small">'+esc(title)+'</span><p class="lb-jp" lang="ja">'+c.jp(s)+'</p></div>'+speak(c,s,rd)+'</div><p class="lb-help">'+esc(help)+'</p>'+note(source)+'</div>';}
  function compactLab(){return matchMedia('(max-width:640px)').matches}
  function svg(c,label,inside,h=224,w=600){const m=c.unique;return '<svg class="lb-art" role="img" aria-label="'+esc(label)+'" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMid meet"><defs><marker id="'+m+'-arr" viewBox="0 0 8 8" markerWidth="7" markerHeight="7" refX="6.5" refY="4" orient="auto-start-reverse" markerUnits="strokeWidth"><path d="M1 1l6 3-6 3z" fill="var(--lb-red)"/></marker><pattern id="'+m+'-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".75" class="lb-dot"/></pattern></defs><rect width="'+w+'" height="'+h+'" fill="url(#'+m+'-dots)"/>'+inside+'</svg>';}
  function t(x,y,s,cls='lb-svg-text',anchor='middle'){return '<text x="'+x+'" y="'+y+'" class="'+cls+'" text-anchor="'+anchor+'" dominant-baseline="middle">'+esc(s)+'</text>';}
  function path(d,cls='lb-inkline',more=''){return '<path d="'+d+'" class="'+cls+'" '+more+'/>';}
  function circle(x,y,r,cls){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+cls+'"/>';}
  function rect(x,y,w,h,cls='lb-paper',r=8){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" class="'+cls+'"/>';}
  function arrow(c,d,cls='lb-arrow'){return path(d,cls,'marker-end="url(#'+c.unique+'-arr)"');}
  function line(x1,y1,x2,y2,cls='lb-inkline'){return path('M'+x1+' '+y1+'L'+x2+' '+y2,cls);}
  function person(x,y,hi=false){return '<g transform="translate('+x+' '+y+')">'+circle(0,-13,9,hi?'lb-hotfill':'lb-greenfill')+path('M-18 18v-5c0-19 36-19 36 0v5z',hi?'lb-hotfill':'lb-greenfill')+'</g>';}
  function mora(s){const a=[];for(const ch of s) if (/[ゃゅょぁぃぅぇぉャュョァィゥェォ]/.test(ch)&&a.length) a[a.length-1]+=ch; else a.push(ch);return a;}
  function chartPitch(c,r) {
    const isAdj=r.reading.endsWith('い') && ['熱い','厚い'].includes(r.term);
    const a=mora(r.reading),n=a.length;
    if(!isAdj)a.push('が');
    const mobile=compactLab(),w=mobile?312:600;
    const start=mobile?65:112,end=mobile?256:472,side=mobile?22:43;
    const px=i=>start+i*((end-start)/Math.max(a.length-1,1)),level=i=>r.pitch===1?i===0:i>0&&(r.pitch===0||i<r.pitch);
    const py=i=>level(i)?70:143;
    let s=t(side,70,'高','lb-svg-mini')+t(side,143,'低','lb-svg-mini')+line(side+16,70,w-13,70,'lb-dash')+line(side+16,143,w-13,143,'lb-dash');
    if(!isAdj)s+=rect(px(n)-35,22,70,166,'lb-bay',9)+t(px(n),39,'后接助词','lb-svg-tiny');
    s+=path(a.map((_,i)=>(i?'L':'M')+px(i)+' '+py(i)).join(' '),'lb-redline');
    a.forEach((ch,i)=>{s+=circle(px(i),py(i),i===r.pitch-1?8:6,i===r.pitch-1?'lb-hotfill':'lb-greenfill')+t(px(i),181,ch,'lb-svg-jp')});
    if(r.pitch>0)s+=t(px(r.pitch-1),py(r.pitch-1)-20,'核','lb-svg-tiny');
    return svg(c,r.term+' 的声调折线',s,208,w);
  }
  function labPitch(c){
    const q=c.state,p=material.pitch,r=p[q.i];
    if(q.blind){
      const key=q.quiz===0?p[3]:p[4],correct=q.choice===key.pitch;
      return {tools:btn('challenge',0,'返回折线')+btn('listen',0,'重听真人录音')+btn('nextQuiz',0,'换一题'),scene:q.reveal?chartPitch(c,key):svg(c,'先听一遍，再判断高低',path('M90 112h90l12-12 10 34 15-59 14 73 10-52 12 16h81l9-13 12 31 16-60 16 71 11-46 12 17h96','lb-redline')+t(300,176,'听「雨」或「飴」的孤立词音','lb-svg-text')),result:'<div class="lb-result"><span class="lb-small">听到哪种走向？</span>'+seg('answer',['后拍较高 · 飴⓪','首拍后下降 · 雨①'],q.choice)+(q.reveal?'<p role="status" class="lb-help">'+esc((correct?'判断正确。':'再听一次。')+key.term+'（'+key.reading+'）'+key.note)+'</p>':'')+'</div>',tip:'这组对立在孤立词音中可听辨。没有把「橋／端」的词尾核差别做成孤立音盲猜。'};
    }
    return {tools:sel('示范词','i',p.map(x=>x.term+' · '+x.zh),q.i)+btn('challenge',0,'听音辨调'),scene:chartPitch(c,r),result:result(c,'东京词典型 '+['⓪','①','②','③','④','⑤'][r.pitch],r.term,r.note,material.source_notes.pitch,r.reading),tip:'折线画的是相对高低，不是连续声学基频。录音播放所选词本身。'};
  }
  function labVerb(c){
    const q=c.state,v=verbChoices[q.i],all=conjugate(...v),form=forms[q.mode],value=all[form],raw=v[0],stem=raw.slice(0,-1),same=Array.from(value).findIndex((x,i)=>x!==raw[i]);const cut=same<0?value.length:same;
    const col=q.mode===0?1:q.mode===1||q.mode===9||q.mode===10||q.mode===11?0:q.mode===5||q.mode===7||q.mode===8?3:q.mode===6?4:2;
    const god=v[1]==='五段';
    let s='';
    if(god){const g=kanaRows[raw.slice(-1)];const lane=['未然','连用','辞书','假定','意志'];lane.forEach((label,i)=>{const x=100+i*100;s+=rect(x-31,44,62,59,col===i?'lb-tint-hot':'lb-paper')+t(x,74,g[i],'lb-svg-jp')+t(x,121,label,'lb-svg-mini');});s+=t(300,176,q.mode===3||q.mode===4?'て／た形先看词尾音便，不直接照搬五段移位。':'词尾换段，再接对应语尾。','lb-svg-text');}
    else{s+=rect(76,58,170,67,'lb-paper')+t(161,93,raw,'lb-svg-jp')+arrow(c,'M260 91h60')+rect(340,58,184,67,'lb-tint-hot')+t(432,93,value.split('／')[0],'lb-svg-jp')+t(300,172,v[1]==='一段'?'去掉「る」，接上所选语尾。':'不规则动词须整组记，不按五段移动。','lb-svg-text');}
    let help=god && raw.endsWith('る')?'这个词虽然以る结尾，仍是五段动词。':v[1]+'动词。';
    if(q.mode===11)help+=god&&raw.slice(-1)!=='す'?' 五段非す词尾在口语中还可把せられる缩成される，规范全形如上。':' 显示完整形式。一段、する和す结尾的五段动词不能照搬「書かされる」的省约。';
    if(raw==='来る')help+=' 来ます读きます，来ない读こない，来れば读くれば。';
    const yomi=conjugate(v[2],v[1],v[2])[form];
    const colored=esc(value.slice(0,cut))+'<mark>'+esc(value.slice(cut))+'</mark>';
    const japanese=/[一-龯]/.test(value)?'<ruby>'+colored+'<rt>'+esc(yomi)+'</rt></ruby>':colored;
    return {tools:sel('动词','i',verbChoices.map(x=>x[0]+' · '+x[1]),q.i)+sel('目标形态','mode',forms,q.mode),scene:svg(c,raw+' '+form,s,202),result:'<div class="lb-result"><div class="lb-result-line"><div><span class="lb-small">'+esc(form)+'</span><p class="lb-output" lang="ja">'+japanese+'</p></div>'+speak(c,value.split('／')[0],yomi.split('／')[0])+'</div><p class="lb-help">'+esc(help)+'</p>'+note('日语动词变形规则表.doc；动词类别据 JMdict。')+'</div>'};
  }
  function labFocus(c){
    const q=c.state,m=material.focus[q.i],positions=q.i===1?[420,185]:q.i===3?[300,122]:[182,185];
    let x=positions[0],s=path('M'+x+' 12L'+(x-92)+' 166H'+(x+92)+'Z','lb-beam')+line(65,175,535,175,'lb-inkline')+person(181,124,q.i!==1)+person(420,124,q.i===1);
    s+=t(181,198,q.i===3?'コーヒー':'話題','lb-svg-text')+t(420,198,q.i===3?'お茶':'焦点','lb-svg-text')+t(300,40,focusPrompts[q.i],'lb-svg-mini');
    return {tools:seg('i',material.focus.map(v=>v[0]),q.i),scene:svg(c,'话题与新信息的照明范围',s),result:result(c,m[3]+' → '+m[4],m[1],m[2],material.source_notes.focus)};
  }
  function labSpace(c){
    const q=c.state,m=material.space[q.i];
    if(compactLab()){
      const venue=q.i===1,stop=q.i===0,time=q.i===5,origin=q.i===4,edge=q.i===3;
      let im=path('M14 151q116-50 276-42','lb-road')+path('M23 184q125-32 276-42','lb-street')+rect(212,50,68,57,'lb-paper')+path('M204 54l41-24 42 24z','lb-greenfill')+t(246,81,'駅','lb-svg-jp')+rect(34,112,47,36,'lb-paper')+path('M26 114l31-23 32 23z','lb-greenfill')+t(56,132,'家');
      if(venue)im+=rect(194,19,100,110,'lb-arena',14)+person(229,153,true);
      else if(origin)im+=circle(82,150,8,'lb-hotfill')+arrow(c,'M93 148q50-23 108-20');
      else im+=arrow(c,(edge||q.i===2)?'M95 153q53-31 101-30':'M94 148q53-27 131-28');
      if(stop)im+=circle(242,120,8,'lb-stop');
      if(time)im+=line(248,103,248,136,'lb-redline');
      return {tools:seg('i',material.space.map(v=>v[0]),q.i),scene:svg(c,m[0]+' 空间示意',im,192,312),result:result(c,m[1].includes('駅')?'车站 · '+m[2]:m[2],m[1],m[3],'日语格助词全部学习笔记 · 格与动作场景重绘')};
    }
    let s=path('M0 166c113-38 199-21 248-63s149-48 352-11','lb-road')+path('M56 200c91-6 159-19 221-49s160-39 291-28','lb-street')+rect(387,60,96,63,'lb-paper')+path('M380 62l57-31 55 31z','lb-greenfill')+t(435,92,'駅','lb-svg-jp')+rect(70,126,56,40,'lb-paper')+path('M59 125l39-31 39 31z','lb-greenfill')+t(98,150,'家','lb-svg-text');
    if(q.i===1) s+=rect(365,20,141,118,'lb-arena',18)+person(382,151,true);
    else if(q.i===3)s+=arrow(c,'M141 167q105-48 207-24');
    else if(q.i===4)s+=circle(112,166,9,'lb-hotfill')+arrow(c,'M124 165q71-24 124-15');
    else {s+=arrow(c,q.i===2?'M137 161q115-22 211-56':'M137 161q144-13 275-45');if(q.i===0)s+=circle(418,117,10,'lb-stop');if(q.i===5)s+=line(421,102,421,132,'lb-redline');}
    return {tools:seg('i',material.space.map(v=>v[0]),q.i),scene:svg(c,m[0]+' 空间示意',s,206),result:result(c,m[1].includes('駅')?'车站 · '+m[2]:m[2],m[1],m[3],'日语格助词全部学习笔记.pdf · 格与动作场景重绘')};
  }
  function labPairs(c){
    const q=c.state,p=material.pairs[q.i],m=q.mode,b=q.unit&&p.result.length?1:0;
    const active=m===1;
    function icon(x,y,open){
      if(/開く|閉まる/.test(p.a))return rect(x-26,y-22,53,44,'lb-paper',2)+path(open?'M'+(x-24)+' '+(y-20)+'l23 7v36l-23-5z':'M'+x+' '+(y-20)+'v39','lb-outline');
      if(/消える|点く/.test(p.a))return circle(x,y-4,16,open?'lb-hotfill':'lb-paper')+path('M'+(x-7)+' '+(y+15)+'h14m-12 5h10','lb-inkline');
      if(/割れる|折れる|破れる|壊れる/.test(p.a))return rect(x-21,y-18,42,39,'lb-paper',3)+path('M'+x+' '+(y-17)+'l-7 12 11 7-9 16','lb-redline');
      return circle(x,y,20,open?'lb-tint-hot':'lb-paper')+path('M'+(x-9)+' '+y+'q8 -15 18 0q-9 15-18 0','lb-inkline');
    }
    let s=rect(24,21,265,146,active?'lb-paper':'lb-tint')+rect(311,21,265,146,active?'lb-tint':'lb-paper')+t(156,44,'结果镜头','lb-svg-mini')+t(443,44,'动作镜头','lb-svg-mini')+icon(152,98,true)+person(366,96,active)+arrow(c,'M390 99h35')+icon(468,98,true)+t(156,146,'事物 が '+p.a,'lb-svg-text')+t(443,146,'人 が · 事物 を '+p.b,'lb-svg-text');
    const sentence=b?p.result[m]:m?p.bx:p.ax;
    const tools=sel('高频词对','i',material.pairs.map(v=>v.a+'／'+v.b),q.i)+seg('mode',['看结果','看施力者'],m)+(p.result.length?seg('unit',['过去的事','结果状态'],b):'');
    const help=b?(m?'「てある」表示有人为某个目的预先安排，画面里的人可以不出现。':'「ている」在这里描述变化后的状态，无须说明谁动的手。'):(m?'把执行者放进镜头，受作用的事物用を。':'把焦点放在事物发生了什么；用自动词不等于一定没有人为原因。');
    return {tools,scene:svg(c,'自他因果分屏',s,185),result:result(c,m?p.b+' · '+p.br:p.a+' · '+p.ar,sentence,help,p.source)};
  }
  function labOnbin(c){
    const q=c.state,r=onbin[q.i],stem=r[0].slice(0,-1),final=q.mode?r[3]:r[2],show=[r[0],r[1],final];
    let s='';show.forEach((w,i)=>{const x=102+i*198; s+=rect(x-66,54,132,70,q.step===i?'lb-tint-hot':'lb-paper')+t(x,89,i<=q.step?w:'…','lb-svg-jp')+t(x,150,['辞书形','辨认末尾','变音接续'][i],'lb-svg-mini');if(i<2)s+=arrow(c,'M'+(x+75)+' 88h40');});
    return {tools:sel('词尾示例','i',onbin.map(v=>v[0]+' · '+v[1]),q.i)+seg('mode',['て形','た形'],q.mode)+range('step',q.step,2,'拆解进度'),scene:svg(c,'音便拆解三步',s,182),result:result(c,['起点','词尾','结果'][q.step],q.step===2?stem+final:r[0],q.step===2?r[4]+'。把「'+r[1]+'」换成「'+final+'」。':q.step===1?'保留前面的词干，先定位最后一个假名「'+r[1]+'」。':'拖到右侧，逐步揭示变化。','日语动词变形表一览.pdf · て形／た形')};
  }
  function labGive(c){
    const q=c.state,a=material.give;
    const cases=[[a[0],a[1]],[a[2],['我 → 友人','收的人','田中さんに本をもらいました。','镜头切到友人，由他称原来的赠书人为田中さん。','田中','友だち','もらう']],[a[3],a[4]],[a[5],['友人 → 妹妹','收的人','妹は友だちから本をもらいました。','保持在妹妹一边，让妹妹作话题，朋友改用から。','友だち','妹','もらう']],[['帮忙带路','给的人','友だちが駅まで案内してくれました。','帮忙的是朋友，受惠的是说话人。','友だち','私','てくれる'],a[6]]];
    const r=cases[q.i][q.mode],toward=q.mode===1;
    let s=circle(170,102,65,'lb-soft-ring')+circle(423,102,65,'lb-soft-ring')+person(170,95,!toward)+person(423,95,toward)+t(170,142,r[4],'lb-svg-text')+t(423,142,r[5],'lb-svg-text')+arrow(c,'M242 102h105')+t(298,81,q.i===4?'道案内':'本','lb-svg-mini')+t(298,166,'恩惠方向不变','lb-svg-mini');
    const vantage=toward?423:170;s+=path('M'+(vantage-14)+' 185l14-8 14 8','lb-redline')+t(vantage,206,'叙述视角','lb-svg-tiny');
    return {tools:sel('物品或好意的流向','i',cases.map(x=>x[0][0]),q.i)+seg('mode',['从给的一方说','从收的一方说'],q.mode),scene:svg(c,'给予者与接受者的关系圈和流向',s,218),result:result(c,r[6],r[2],r[3],material.source_notes.give)};
  }
  function labVoice(c){
    const q=c.state,i=q.step,r=material.voices[i],labels=material.voices.map(x=>x[0]);
    const leftTopic=i===0||i===3;
    const entity=(label,x,hot)=>label==='作文'?rect(x-15,65,31,39,hot?'lb-tint-hot':'lb-paper',3)+line(x-9,77,x+9,77)+line(x-9,85,x+6,85):person(x,86,hot);
    let s=rect(33,33,153,114,leftTopic?'lb-tint-hot':'lb-paper')+rect(414,33,153,114,leftTopic?'lb-paper':'lb-tint-hot')+entity(r[2],108,leftTopic)+entity(r[3],490,!leftTopic)+t(108,48,leftTopic?'主语／话题':'施事／指示者','lb-svg-tiny')+t(490,48,leftTopic?'对象／执行者':'主语／话题','lb-svg-tiny')+t(108,131,r[2],'lb-svg-text')+t(490,131,r[3],'lb-svg-text');
    s+=i===3?arrow(c,'M195 85h207'):i===4?arrow(c,'M195 70h207')+arrow(c,'M401 100H200'):i===2?arrow(c,'M195 88q104 65 204 0'):arrow(c,'M195 85h207');
    s+=t(300,51,['読む','読まれる','読まれる','読ませる','読まされる'][i],'lb-svg-jp')+t(300,174,['実行する人が中心','作文に焦点','日記の持ち主が困る','指示する人が加わる','要求された人が中心'][i],'lb-svg-mini');
    return {tools:range('step',i,4,'语态位置')+seg('step',labels,i),scene:svg(c,r[0]+'的施事和受事',s,194),result:result(c,r[0],r[1],r[4],'日语基础语法（完整篇）.pdf · 视角对照为本书编写')};
  }
  const keigoCats=['尊敬语','谦让语Ⅰ','谦让语Ⅱ','礼貌语','美化语'];
  function respectDial(c,type,who){
    const dirs=['抬高动作人','尊重动作所向','对听者郑重','礼貌地叙述','修饰措辞','亲近关系的普通体'];
    const listener=type===2||type===3;
    let s=person(160,83,type===0)+person(425,83,type===1)+t(160,119,'动作人','lb-svg-text')+t(425,119,listener?'听话人':'对象','lb-svg-text');
    if(type===0)s+=arrow(c,'M157 58q-9-24 5-39');else if(type===1)s+=arrow(c,'M198 73q92-59 191-3');else if(listener)s+=arrow(c,'M195 90q112 50 199 0');else if(type===4)s+=rect(244,67,111,38,'lb-tint-hot')+t(300,87,'お ＋ 名词','lb-svg-mini');else s+=line(197,83,390,83,'lb-dash');
    s+=t(300,153,dirs[type]+' · '+who,'lb-svg-mini');return svg(c,'敬意指向',s,176);
  }
  function labKeigo(c){
    const q=c.state,acts=Object.keys(material.keigo),contexts=['谈社长的动作','向客户谈己方','与同事交谈','家人间闲谈'];
    const extra=material.keigo_extra;
    const switcher=seg('keigoTab',['按场景','敬语五类','原表30项'],q.keigoTab);
    if(q.keigoTab===2){
      const a=material.keigoTable[q.table],vals=[a.respect_in_image,a.humble_in_image,a.polite_in_image];
      const s=rect(211,23,178,54,'lb-tint')+t(300,51,a.base,'lb-svg-jp')+path('M300 78v22M94 102h412M94 102v15M300 102v15M506 102v15','lb-inkline')+
        [94,300,506].map((x,i)=>rect(x-65,120,130,44,'lb-paper')+t(x,143,['尊敬栏','自谦栏','礼貌栏'][i],'lb-svg-mini')).join('');
      return {tools:switcher+sel('图表条目','table',material.keigoTable.map(x=>x.row+' · '+x.base),q.table),scene:svg(c,'原图行项目重绘',s,184),result:'<div class="lb-result"><div class="lb-table">'+vals.map((v,i)=>'<div><b>'+['尊敬栏','自谦栏','礼貌栏'][i]+'</b><span>'+c.jp(v||'—')+'</span></div>').join('')+'</div><p class="lb-help">'+esc(a.note||'按原图记录，不表示同一行的词可以放进任意场景互换。')+'</p>'+note('常用日语敬语30句一览表.png · 原图第'+a.row+'项；以《敬語の指針》辨别功能。')+'</div>'};
    }
    if(q.keigoTab===1){
      const rows=[['社長は資料をご覧になりました。','抬高动作人，不是“把自己的一切都说低”。','17'],['明日、御社へ伺います。','访问动作的目的地是对方，故用伺う。','18'],[extra[0][1],extra[0][2],extra[0][3]],['明日、会場へ行きます。','ます向听者表示礼貌，不等于抬高会场。','16、23'],[extra[4][1],extra[4][2],extra[4][3]]];
      const m=rows[q.keigo];
      return {tools:switcher+seg('keigo',keigoCats,q.keigo),scene:respectDial(c,q.keigo,keigoCats[q.keigo]),result:result(c,keigoCats[q.keigo],m[0],m[1],'文化審議会《敬語の指針》物理第'+m[2]+'页 · 本书例句'),tip:q.keigo===4?'美化语不是所有动词的第五种变形。':'敬语五类描述的是功能，不是按数字排序的五档尊贵程度。'};
    }
    const act=acts[q.i],r=material.keigo[act][q.mode];const type=[0,1,3,5][q.mode];
    return {tools:switcher+sel('动词','i',acts,q.i)+sel('交际场景','mode',contexts,q.mode),scene:respectDial(c,type,contexts[q.mode]),result:result(c,r[1],r[0],r[2],material.source_notes.keigo),tip:q.mode===0?'客户来电时要换立场。对外谈自家负责人，一般不把我方社长当成对方需要抬高的人。':'「ご覧になられる」「おっしゃられる」不是更礼貌的万能升级。'};
  }
  function labCond(c){
    const q=c.state,r=material.conditions[q.i],choices=material.conditions.map(v=>v[1]),active=q.choice;
    let s=rect(29,81,145,57,'lb-tint')+t(101,110,r[0],'lb-svg-text');
    choices.forEach((v,i)=>{const y=31+48*i;const ok=q.reveal&&active===i;
      s+=path('M176 109C248 109 243 '+y+' 329 '+y,ok?'lb-redline':'lb-branch')+rect(335,y-18,73,36,ok?'lb-tint-hot':'lb-paper')+t(372,y,v,'lb-svg-text')+t(476,y,material.conditions[i][0],'lb-svg-mini');});
    const status=q.reveal?(active===q.i?'选对了。':'这次的意图更适合「'+r[1]+'」。'):'先选择路线，再看语境解析。';
    return {tools:sel('表达意图','i',material.conditions.map(x=>x[0]),q.i)+seg('answer',choices,active),scene:svg(c,'四种条件表达的语义分路',s,205),result:q.reveal?result(c,status,r[2],r[3],'蓝宝书 · 条件构式；原情境由本书编写'):'<div class="lb-result"><p class="lb-help" role="status">'+esc(status)+'</p></div>',tip:'条件形式有时可以互换，改换会改变侧重点；图中的路线不是脱离语境的禁令。'};
  }
  function labReading(c){
    const q=c.state,r=material.reading[q.i],details=r.parts,level=q.step,focus=r.parts.length-1;
    const n=details.length, xs=details.map((_,i)=>58+i*486/(n-1));let s='';
    s+=t(300,25,level===n?'只看主干':'原句中 '+n+' 个功能块','lb-svg-mini')+path('M'+xs[0]+' 76V58H'+xs[n-1]+'V76','lb-inkline');
    const keep=(i,v)=>i>=level||i===focus||(level===n&&['内层名词','后半话题'].includes(v[1]));
    details.forEach((v,i)=>{const marked=keep(i,v);s+=rect(xs[i]-48,78,96,49,marked?(i===focus?'lb-tint-hot':'lb-tint'):'lb-paper',5)+t(xs[i],104,v[1],'lb-svg-mini');});
    s+=t(300,157,level===n?r.core:'先看右端，再往左找修饰范围。',level===n?'lb-svg-jp':'lb-svg-text');
    const combined=details.map((v,i)=>'<span class="lb-phrase '+(!keep(i,v)?'is-peeled ':'')+(i===focus?'is-head':'')+'">'+c.jp(v[0])+'</span>').join('');
    const help=level===0?'保留原文。先猜句末是动词还是中心名词。':level===n?'还原主干：'+r.core:details[level-1][2];
    return {tools:sel('原页例句','i',material.reading.map(x=>x.name),q.i)+range('step',level,n,'剥离层级'),scene:svg(c,r.name+'结构图',s,181),result:'<div class="lb-result"><span class="lb-small">物理页原句</span><p class="lb-original" lang="ja">'+combined+'</p><p class="lb-help">'+esc(help)+'</p><div class="lb-result-line"><span>'+esc(r.zh)+'</span>'+speak(c,r.text)+'</div>'+note(r.src)+'</div>'};
  }
  const kanjiSet=['休','語','明','駅','読','広','転','橋','紙','聞','経','図'];
  const cnPing={'休':'休 xiū','語':'语 yǔ','明':'明 míng','駅':'驿 yì','読':'读 dú','広':'广 guǎng','転':'转 zhuǎn','橋':'桥 qiáo','紙':'纸 zhǐ','聞':'闻 wén','経':'经 jīng','図':'图 tú'};
  function labKanji(c){
    const q=c.state,db=c.ctx.lex?.kanji||[], options=kanjiSet.map(k=>db.find(x=>x.term===k)||material.kanjiSeed.find(x=>x.term===k)).filter(Boolean);
    const r=options[q.i]||options[0],parts=(r.parts||[]).slice(0,5),reads=(q.mode?r.kun:r.on)||[];
    const xs=parts.map((_,i)=>parts.length<2?300:100+i*400/(parts.length-1));
    let s=rect(254,12,92,72,'lb-tint-hot',5)+line(300,14,300,82,'lb-dash')+line(256,48,343,48,'lb-dash')+t(300,51,r.term,'lb-svg-kanji');
    parts.forEach((v,i)=>{s+=path('M300 86v13H'+xs[i]+'v14','lb-branch')+rect(xs[i]-30,115,60,48,'lb-paper',4)+t(xs[i],141,v,'lb-svg-jp');});
    if(!parts.length)s+=t(300,133,'目前的构字索引未核到拆分','lb-svg-mini');
    const examples=Array.isArray(r.examples)?r.examples.filter(x=>x.term).slice(0,3):[];
    return {tools:sel('常用字','i',options.map(x=>x.term),q.i)+seg('mode',['音读','训读'],q.mode),scene:svg(c,'部件树 '+r.term,s,184),result:'<div class="lb-result"><span class="lb-small">'+(q.mode?'训读':'音读')+' · '+r.strokes+'画 · 字典部首 '+esc(r.radical||'未列')+'</span><p class="lb-output">'+esc(reads.join('、')||'本条未列')+'</p><div class="lb-example-chips">'+examples.map(x=>'<div><ruby lang="ja">'+esc(x.term)+'<rt>'+esc(x.reading)+'</rt></ruby>'+speak(c,x.term,x.reading)+'</div>').join('')+'</div><p class="lb-help">'+esc(cnPing[r.term]||'')+' 是现代汉语对照，不能从拼音机械推算音读。'+(r.term==='聞'?' 日语「新聞」是报纸，不等于中文“新闻”。':'')+'</p>'+note(r.source+'；部件图据 TheKanjiMap。')+'</div>'};
  }
  function labOnom(c){
    const q=c.state,rows=material.onom,r=rows[q.i],kinds=['质地','动作','状态','感情','声音'];
    const cells={};rows.forEach((a,i)=>(cells[a[1]+'|'+a[2]]||=[]).push(i));
    let s=t(128,17,'轻／柔','lb-svg-mini')+t(298,17,'中间','lb-svg-mini')+t(478,17,'重／强','lb-svg-mini');
    kinds.forEach((k,y)=>{const yy=35+y*42;s+=t(29,yy+20,k,'lb-svg-mini');[0,1,2].forEach((x)=>{const xx=58+172*x,ids=cells[x+'|'+k]||[];s+=rect(xx,yy,155,35,ids.includes(q.i)?'lb-tint-hot':'lb-paper',3);ids.forEach((i,j)=>{const cx=xx+155*(j+.5)/ids.length;s+='<g tabindex="0" role="button" aria-label="选择 '+esc(rows[i][0])+'" data-lb-key="i" data-lb-val="'+i+'">'+rect(cx-32,yy+1,64,32,'lb-hit',2)+t(cx,yy+19,rows[i][0],ids.length>1?'lb-svg-tiny':'lb-svg-mini')+'</g>';});});});
    return {tools:sel('场景词','i',rows.map(x=>x[0]+' · '+x[5]),q.i),scene:svg(c,'声音质感二维矩阵',s,254),result:result(c,r[0]+' · '+r[2],r[3],r[4],material.source_notes.onom)};
  }
  function contrastMarkup(c,s,marks){
    const escaped=marks.filter(x=>s.includes(x)).sort((a,b)=>b.length-a.length);
    if(!escaped.length)return c.jp(s);
    const chunks=[];let p=0;
    while(p<s.length){const matches=escaped.map(x=>[s.indexOf(x,p),x]).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0] || b[1].length-a[1].length);if(!matches.length){chunks.push(c.jp(s.slice(p)));break;}const [i,w]=matches[0];if(i>p)chunks.push(c.jp(s.slice(p,i)));chunks.push('<mark>'+c.jp(w)+'</mark>');p=i+w.length;}
    return chunks.join('');
  }
  function labRegister(c){
    const q=c.state,r=material.register[q.i],styles=['朋友口语','职场标准','新闻书面'],names=['对话','职场','报刊'],selected=q.mode,sentence=r[1+selected];
    const mark=[['んだって','そうです','という','新店舗'],['ちゃった','ました','すでに','完了'],['てるよ','ています','現在','補修','行われている'],['なきゃ','必要があります','事前','必要だ']][q.i];
    let s='';
    [0,1,2].forEach((n)=>{const x=90+n*210,cl=n===selected?'lb-tint-hot':'lb-paper';if(n===0){s+=rect(x-41,38,82,54,cl,15)+path('M'+(x-13)+' 92l-10 13 26-13','lb-outline')+t(x,66,'…','lb-svg-jp');}else if(n===1){s+=rect(x-40,46,80,49,cl,3)+path('M'+(x-17)+' 45v-8h34v8M'+(x-40)+' 61q40 18 80 0','lb-inkline');}else{s+=rect(x-35,33,70,65,cl,2)+rect(x-26,43,20,18,'lb-bay',1)+line(x,45,x+23,45)+line(x,53,x+23,53)+line(x-25,71,x+23,71)+line(x-25,80,x+16,80);}s+=t(x,129,names[n],'lb-svg-text');if(n<2)s+=line(x+62,69,x+143,69,'lb-dash');});
    return {tools:sel('同一件事','i',material.register.map(v=>v[0]),q.i)+seg('mode',styles,selected),scene:svg(c,'对话、工作与报刊三种载体',s,156),result:'<div class="lb-result"><div class="lb-result-line"><div><span class="lb-small">'+esc(styles[selected])+'</span><p class="lb-original" lang="ja">'+contrastMarkup(c,sentence,mark)+'</p></div>'+speak(c,sentence)+'</div><p class="lb-help">'+esc(r[4])+'</p>'+note(material.source_notes.register)+'</div>'};
  }
  function labAssembly(c){
    const q=c.state,rows=material.assembly,r=rows[q.i],selected=q.choice,a=selected<0?'…':rows[selected][1];
    const tabs=seg('unit',['接续拼装','按形态查构式'],q.unit);
    if(q.unit===1){
      const patterns=[/辞書|辞书|辞典|辞書形|動?[-－]?[ルる]形/,/タ形|た形|動た|動詞タ|Vタ/i,/ナイ形|ない形|動ない|動詞ナイ|Vナイ/i,/Ｎの|Nの|名詞[＋+]?の|名[＋+]?の|名词.{0,3}の/i,/普通形|普通体|普通形体/,/テ形|て形|動て|動詞テ|Vテ/i,/未然形|ナイ形.*ナイ|ない形.*ない|ず形/,/名詞|名词|Ｎ|名(?=[＋+・])|\\bN\\b/i];
      const idx=q.cat,selectedForm=rows[idx][0],source=c.ctx.lex?.grammar||[];
      const found=source.filter(x=>patterns[idx].test(String(x.connection||'')));
      const m=rows[idx];let s=rect(53,53,188,62,'lb-tint')+t(147,86,selectedForm,'lb-svg-jp')+arrow(c,'M249 83h69')+rect(331,53,205,62,'lb-paper')+t(432,86,'＋ '+m[2],'lb-svg-jp');
      const sample=found.slice(0,6).map(v=>'<div><b>'+esc(v.level||'辞书条目')+'</b><span>'+c.jp(v.term)+' · '+esc(v.connection||'')+'</span></div>').join('');
      return {tools:tabs+sel('接续形态','cat',rows.map(v=>v[0]),idx),scene:svg(c,selectedForm+'可接构式示例',s,158),result:'<div class="lb-result"><p class="lb-help">'+esc('示范：'+m[1]+'＋'+m[2]+'。')+'</p>'+(found.length?'<div class="lb-table">'+sample+'</div>'+note('当前词库有 '+found.length+' 条接续栏明确写出该形式；先列前 '+Math.min(6,found.length)+' 条。'):'<p class="lb-help">查表示例：'+c.jp(m[3])+'</p>')+'</div>'};
    }
    // Both noun+の and verb nonpast are genuinely valid before 前に; reward either.
    const ok=selected>=0 && (selected===q.i || (r[2]==='前に' && rows[selected][2]==='前に'));
    const full=ok&&selected!==q.i?rows[selected][3]:r[3];
    let s=path('M53 53h175v15q23-10 23 13t-23 13v21H53Z',q.reveal&&!ok?'lb-tint-hot':'lb-tint')+path('M252 53h238v62H252V94q23 10 23-13t-23-13z','lb-paper')+t(140,84,a,'lb-svg-jp')+t(380,84,r[2],'lb-svg-jp')+t(159,149,'选中的左半块','lb-svg-mini')+t(376,149,'当前构式','lb-svg-mini');
    const status=q.reveal?(ok?'接续成立。':'这块不能直接拼成当前想表达的构式。'):'选择一个接续块后点击验证。';
    return {tools:tabs+sel('想表达','i',rows.map(v=>v[4]+' · '+v[2]),q.i)+sel('可用接续块','assemblyChoice',['请选择',...rows.map(v=>v[0]+' ／ '+v[1])],selected+1)+btn('check',0,'验证接续'),scene:svg(c,'接续拼接形态',s,173),result:q.reveal?result(c,status,full,r[5]+' 当前左端参考「'+r[1]+'」。',material.source_notes.assembly):'<div class="lb-result"><p class="lb-help" role="status">'+esc(status)+'</p></div>'};
  }
  function labTimeline(c){
    const q=c.state,a=material.timeline,r=a[q.i],left=93,right=516,mid=300;
    let s=line(left,101,right,101,'lb-axis')+circle(mid,101,7,'lb-greenfill')+t(mid,131,'现在','lb-svg-mini')+t(left,131,'过去','lb-svg-mini')+t(right,131,'将来','lb-svg-mini');
    if(q.i===0)s+=circle(219,101,9,'lb-hotfill')+arrow(c,'M220 86q92-65 199 0')+t(216,62,'先做','lb-svg-mini')+t(433,76,'备用','lb-svg-mini');
    if(q.i===1)s+=path('M264 99q27-83 76 0','lb-redline')+circle(337,99,7,'lb-hotfill')+t(303,44,'试一次','lb-svg-mini');
    if(q.i===2)s+=arrow(c,'M117 84h150')+line(273,63,273,105,'lb-redline')+t(272,45,'已经完成','lb-svg-mini');
    if(q.i===3)s+=arrow(c,'M307 86q76-48 188-17')+t(439,40,'向后来发展','lb-svg-mini');
    if(q.i===4)s+=arrow(c,'M109 77q77-45 178 9')+t(175,40,'一路到现在','lb-svg-mini');
    return {tools:seg('i',a.map(v=>v[0]),q.i),scene:svg(c,'时间轴上 '+r[0]+' 的方向',s,160),result:result(c,r[1],r[2],r[3],material.source_notes.timeline)};
  }
  const views=[labPitch,labVerb,labFocus,labSpace,labPairs,labOnbin,labGive,labVoice,labKeigo,labCond,labReading,labKanji,labOnom,labRegister,labAssembly,labTimeline];
  window.KotobaLabs={mount,conjugate,names:labs.map(x=>x[0])};
})();



