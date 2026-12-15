window.MaterialShellContent = {
  "title": "激素總論：分類、接受器與回饋",
  "slug": "hormone-basics",
  "activityId": "endo-hormone-basics-v1",
  "materialVersion": "hormone-basics-ag2",
  "legendDisplay": "compact",
  "ui": {
    "opening": "準備開始",
    "start": "開始",
    "ending": "重點整理",
    "endingDone": "完成旅程",
    "truefalse": "是非確認",
    "transition": "準備進入考核",
    "foundation": "第一階段：先備確認",
    "case": "第二階段：情境考核",
    "complete": "本單元通關！",
    "beginAssessment": "開始第一階段",
    "continue": "繼續",
    "correct": "答對了！",
    "map": "總圖",
    "mapTitle": "總圖 · 重點整理",
    "overview": "總覽",
    "teach": "教學",
    "passed": "過關",
    "reset": "重置",
    "zoom": "放大檢視圖片",
    "timeRemaining": "剩下 {n} 秒",
    "assessmentTimeout": "時間到，這題還不熟，請重新開始考核。",
    "restartAssessment": "重新開始考核",
    "retryFoundation": "基礎題重新開始",
    "imageLoading": "圖片載入中",
    "imageRetry": "圖片載入失敗，點此重試",
    "close": "關閉",
    "teachGuide": "先看圖例，認識圖上的編號，再按圖下方每個按鈕切換看圖。全部看過後，按〔看完了，開始作答〕。",
    "textGuide": "先讀完本關說明，再按〔看完了，開始作答〕。",
    "reviewGuide": "切換按鈕看圖，對照相同編號讀圖例；看完按〔返回作答〕。",
    "stateSeen": "已看",
    "stateUnseen": "未看",
    "stateProgress": "已看 {seen}／{total} 個狀態；請按標示「未看」的按鈕。",
    "statesDone": "所有狀態都看過了。讀完圖例後，可往下開始作答。",
    "returnTeach": "回去看說明",
    "returnQuiz": "返回作答",
    "returnProgress": "返回原進度",
    "startQuiz": "看完了，開始作答",
    "submit": "確認送出",
    "retry": "再試一次",
    "retryCase": "重新挑戰第二階段",
    "retryEnding": "從第 1 格重來",
    "hint": "看提示",
    "hintLabel": "提示：",
    "next": "下一題",
    "nextLevel": "下一關",
    "showMap": "查看重點整理總圖",
    "summaryLabel": "這關重點：",
    "unselected": "(未選)",
    "resetOrder": "重選順序",
    "expand": "▼ 展開",
    "collapse": "▲ 收起",
    "locked": "過關後打開",
    "more": "看更多",
    "less": "收起",
    "yes": "對",
    "no": "錯",
    "levelHeader": "第 {n}／{total} 關 · {title}",
    "questionHeader": "第 {n}／{total} 題",
    "levelTab": "第 {n} 關",
    "unseen": "還有 {n} 個沒看",
    "passTitle": "第 {n} 關完成",
    "orderBadge": "第 {n} 步",
    "revisit": "回第 {n} 關看",
    "mapNode": "第 {n} 關：{title}",
    "tick": "✓",
    "lock": "🔒",
    "arrow": "↓",
    "legendFrameTitle": "完整圖與圖例",
    "legendRead": "先看圖例",
    "legendReadDone": "放大圖例 · 已看",
    "legendHeading": "圖例",
    "legendDialogTitle": "放大圖例",
    "legendBack": "返回",
    "legendConfirm": "圖例看完了",
    "legendFirstHint": "請先看圖例，認識圖中每種符號。",
    "legendDialogHint": "請查看全部圖例，再按「圖例看完了」。",
    "legendNotReady": "圖例圖片尚未準備完成，請返回後重試。",
    "legendLoadFailed": "圖例圖片載入失敗，請返回後重試。",
    "legendUnavailable": "尚未取樣",
    "legendProgress": "已看 {seen}／{total} 個必看步驟",
    "legendRemaining": "還有 {n} 個必看步驟",
    "focusWhole": "看完整圖",
    "focusZoom": "放大這一區"
  },
  "opening": {
    "prompt": "激素經血液傳遞訊息，細胞收到後會怎麼反應？依序比較接受器、化學分類與回饋，完成六關。"
  },
  "levels": [
    {
      "id": "L1",
      "title": "訊息送到哪裡",
      "summary": "內分泌經血液傳遞，外分泌經導管；有專一接受器的細胞才能成為標的。",
      "items": "內分泌經血液傳遞，外分泌經導管；有專一接受器的細胞才能成為標的。",
      "states": [
        {
          "id": "p1",
          "btnText": "血液傳訊",
          "img": "figures/hormone-basics-01.svg",
          "ratio": "4 / 3",
          "caption": "內分泌腺把激素送進血液帶往全身，只有帶專一接受器的標的細胞才收得到訊息。心臟、腎臟、胃腸及脂肪組織也有內分泌功能：心房分泌心房排鈉肽，腎臟分泌紅血球生成素及腎素，胃腺分泌胃泌素，脂肪組織分泌瘦體素。",
          "highlightNums": [
            "1",
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "內分泌腺",
              "func": "激素釋入血液"
            },
            {
              "num": "2",
              "name": "血液",
              "func": "輸送訊息"
            },
            {
              "num": "3",
              "name": "標的細胞",
              "func": "具有專一接受器"
            },
            {
              "num": "4",
              "name": "外分泌導管",
              "func": "把分泌物送到出口"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L1-p1"
        },
        {
          "id": "p2",
          "btnText": "有管與無管",
          "img": "figures/hormone-basics-01.svg",
          "ratio": "4 / 3",
          "caption": "內分泌腺沒有導管，把激素放進血液送出去，例如升糖素隨血送到肝臟。外分泌腺有導管，像汗腺直接用導管把汗送到皮膚表面。",
          "highlightNums": [
            "1",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "內分泌腺",
              "func": "激素釋入血液"
            },
            {
              "num": "2",
              "name": "血液",
              "func": "輸送訊息"
            },
            {
              "num": "3",
              "name": "標的細胞",
              "func": "具有專一接受器"
            },
            {
              "num": "4",
              "name": "外分泌導管",
              "func": "把分泌物送到出口"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L1-p2"
        },
        {
          "id": "p3",
          "btnText": "少量也有反應",
          "img": "figures/hormone-basics-01.svg",
          "ratio": "4 / 3",
          "caption": "激素只要一點點量，就能讓細胞起反應。雖然血液會把激素帶到全身，但細胞有沒有對應的接受器、接到後做什麼反應，還是看各細胞自己。",
          "highlightNums": [
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "內分泌腺",
              "func": "激素釋入血液"
            },
            {
              "num": "2",
              "name": "血液",
              "func": "輸送訊息"
            },
            {
              "num": "3",
              "name": "標的細胞",
              "func": "具有專一接受器"
            },
            {
              "num": "4",
              "name": "外分泌導管",
              "func": "把分泌物送到出口"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L1-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "內分泌腺的訊息主要藉哪一條路徑送往標的細胞？",
          "options": [
            {
              "id": "o0",
              "text": "血液"
            },
            {
              "id": "o1",
              "text": "外分泌導管"
            },
            {
              "id": "o2",
              "text": "僅由細胞內DNA直接運送"
            },
            {
              "id": "o3",
              "text": "僅由第二傳訊者在血中運送"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "內分泌腺把激素釋入血液，送往具有專一接受器的標的細胞。",
          "hint": "先區分輸送路徑與細胞內反應。",
          "feedbackCorrect": "內分泌腺把激素釋入血液，送往具有專一接受器的標的細胞。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "hormone-basics-level-1-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "激素已隨血液到達某細胞，判斷它能否成為標的時，應先看什麼？",
          "options": [
            {
              "id": "o0",
              "text": "是否有專一接受器"
            },
            {
              "id": "o1",
              "text": "是否有外分泌導管"
            },
            {
              "id": "o2",
              "text": "是否把所有激素都轉成cAMP"
            },
            {
              "id": "o3",
              "text": "是否只接受量很多的激素"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "血流能送達不等於所有細胞都回應，接受器的專一性是重點。",
          "hint": "回想標的細胞的條件。",
          "feedbackCorrect": "血流能送達不等於所有細胞都回應，接受器的專一性是重點。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "hormone-basics-level-1-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L2",
      "title": "兩種分類軸線",
      "summary": "化學分類有胺類、胜肽與蛋白質類、類固醇類；化學分類與水脂溶性不同。",
      "items": "化學分類有胺類、胜肽與蛋白質類、類固醇類；化學分類與水脂溶性不同。",
      "states": [
        {
          "id": "p1",
          "btnText": "化學分類",
          "img": "figures/hormone-basics-02.svg",
          "ratio": "4 / 3",
          "caption": "激素依化學結構分三類：胺類、胜肽與蛋白質類，以及類固醇類；前列腺素屬二十碳不飽和脂肪酸系列，作局部激素。化學結構跟「溶在水或脂肪裡」是兩種不同分法。圖中藍框是水溶性、黃框是脂溶性，編號 4 是兩者的分界。",
          "highlightNums": [
            "1",
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "胺類",
              "func": "含兒茶酚胺與甲狀腺素"
            },
            {
              "num": "2",
              "name": "胜肽與蛋白質類",
              "func": "如GH與胰島素"
            },
            {
              "num": "3",
              "name": "類固醇類",
              "func": "膽固醇衍生"
            },
            {
              "num": "4",
              "name": "水溶／脂溶分界",
              "func": "藍框水溶性、黃框脂溶性"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L2-p1"
        },
        {
          "id": "p2",
          "btnText": "各類的例子",
          "img": "figures/hormone-basics-02.svg",
          "ratio": "4 / 3",
          "caption": "胺類包含兒茶酚胺和甲狀腺素。生長激素（GH，促進身體生長）和胰島素由胺基酸串成，屬胜肽與蛋白質類。醛固酮與性激素用膽固醇做成，屬類固醇類。",
          "highlightNums": [
            "1",
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "胺類",
              "func": "含兒茶酚胺與甲狀腺素"
            },
            {
              "num": "2",
              "name": "胜肽與蛋白質類",
              "func": "如GH與胰島素"
            },
            {
              "num": "3",
              "name": "類固醇類",
              "func": "膽固醇衍生"
            },
            {
              "num": "4",
              "name": "水溶／脂溶分界",
              "func": "藍框水溶性、黃框脂溶性"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L2-p2"
        },
        {
          "id": "p3",
          "btnText": "甲狀腺素的例子",
          "img": "figures/hormone-basics-02.svg",
          "ratio": "4 / 3",
          "caption": "同一種化學分類裡，溶解性不一定相同，例如胺類裡既有水溶性的兒茶酚胺，也有脂溶性的甲狀腺素。甲狀腺素雖然溶於脂肪，依結構仍屬胺類，不是類固醇。",
          "highlightNums": [
            "1",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "胺類",
              "func": "含兒茶酚胺與甲狀腺素"
            },
            {
              "num": "2",
              "name": "胜肽與蛋白質類",
              "func": "如GH與胰島素"
            },
            {
              "num": "3",
              "name": "類固醇類",
              "func": "膽固醇衍生"
            },
            {
              "num": "4",
              "name": "水溶／脂溶分界",
              "func": "藍框水溶性、黃框脂溶性"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L2-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "化學分類與溶解性分類，應如何使用？",
          "options": [
            {
              "id": "o0",
              "text": "是不同的分類軸線"
            },
            {
              "id": "o1",
              "text": "兩者的分類名稱完全相同"
            },
            {
              "id": "o2",
              "text": "所有胺類必定是水溶性"
            },
            {
              "id": "o3",
              "text": "脂溶性激素必定是類固醇"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "化學結構與溶解性是不同軸線，甲狀腺素是胺類而具脂溶性。",
          "hint": "用甲狀腺素想想看。",
          "feedbackCorrect": "化學結構與溶解性是不同軸線，甲狀腺素是胺類而具脂溶性。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "hormone-basics-level-2-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "依激素化學分類，下列哪一組屬於胜肽與蛋白質類激素？",
          "options": [
            {
              "id": "o0",
              "text": "GH與胰島素"
            },
            {
              "id": "o1",
              "text": "兒茶酚胺與甲狀腺素"
            },
            {
              "id": "o2",
              "text": "醛固酮與性激素"
            },
            {
              "id": "o3",
              "text": "甲狀腺素與醛固酮"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "依激素化學分類，GH與胰島素屬於胜肽與蛋白質類。",
          "hint": "比較三類的例子。",
          "feedbackCorrect": "依激素化學分類，GH與胰島素屬於胜肽與蛋白質類。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "hormone-basics-level-2-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L3",
      "title": "膜外到膜內：cAMP",
      "summary": "水溶性激素結合膜接受器，環腺苷酶把ATP轉成cAMP，再調節PKA。",
      "items": "水溶性激素結合膜接受器，環腺苷酶把ATP轉成cAMP，再調節PKA。",
      "states": [
        {
          "id": "p1",
          "btnText": "膜接受器",
          "img": "figures/hormone-basics-03.svg",
          "ratio": "4 / 3",
          "caption": "水溶性激素進不去細胞膜，只能在細胞外接上膜表面的接受器。接到後，由細胞內另一群分子當「第二傳訊者」，幫它把消息往內傳。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "激素",
              "func": "第一傳訊者"
            },
            {
              "num": "2",
              "name": "膜接受器",
              "func": "接收細胞外訊息"
            },
            {
              "num": "3",
              "name": "ATP",
              "func": "形成cAMP的原料"
            },
            {
              "num": "4",
              "name": "cAMP",
              "func": "細胞內第二傳訊者"
            },
            {
              "num": "5",
              "name": "PKA",
              "func": "受cAMP路徑調節"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L3-p1"
        },
        {
          "id": "p2",
          "btnText": "cAMP路徑",
          "img": "figures/hormone-basics-03.svg",
          "ratio": "4 / 3",
          "caption": "膜上的環腺苷酶把 ATP（能量分子）變成 cAMP（環腺苷酸），再去調節 PKA（蛋白質激酶 A）。cAMP 是細胞內的傳訊者，不是腺體分泌的激素。圖中膜上藍色方塊為環腺苷酶，透過綠色膜蛋白傳訊。",
          "highlightNums": [
            "3",
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "激素",
              "func": "第一傳訊者"
            },
            {
              "num": "2",
              "name": "膜接受器",
              "func": "接收細胞外訊息"
            },
            {
              "num": "3",
              "name": "ATP",
              "func": "形成cAMP的原料"
            },
            {
              "num": "4",
              "name": "cAMP",
              "func": "細胞內第二傳訊者"
            },
            {
              "num": "5",
              "name": "PKA",
              "func": "受cAMP路徑調節"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L3-p2"
        },
        {
          "id": "p3",
          "btnText": "第一與第二",
          "img": "figures/hormone-basics-03.svg",
          "ratio": "4 / 3",
          "caption": "停在膜外的激素是先到場的「第一傳訊者」，細胞內接手的 cAMP 等則是「第二傳訊者」。這套傳訊能改變細胞內的酶、分泌與肌肉活動。",
          "highlightNums": [
            "1",
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "激素",
              "func": "第一傳訊者"
            },
            {
              "num": "2",
              "name": "膜接受器",
              "func": "接收細胞外訊息"
            },
            {
              "num": "3",
              "name": "ATP",
              "func": "形成cAMP的原料"
            },
            {
              "num": "4",
              "name": "cAMP",
              "func": "細胞內第二傳訊者"
            },
            {
              "num": "5",
              "name": "PKA",
              "func": "受cAMP路徑調節"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L3-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "水溶性激素結合膜接受器後，環腺苷酶將ATP轉成哪種細胞內第二傳訊者？",
          "options": [
            {
              "id": "o0",
              "text": "cAMP"
            },
            {
              "id": "o1",
              "text": "細胞外激素"
            },
            {
              "id": "o2",
              "text": "外分泌導管"
            },
            {
              "id": "o3",
              "text": "標的細胞本身"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "激素為第一傳訊者，cAMP是細胞內第二傳訊者。",
          "hint": "分清膜外與膜內的角色。",
          "feedbackCorrect": "激素為第一傳訊者，cAMP是細胞內第二傳訊者。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "hormone-basics-level-3-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "在cAMP第二傳訊者路徑中，環腺苷酶把哪一項轉成cAMP？",
          "options": [
            {
              "id": "o0",
              "text": "ATP"
            },
            {
              "id": "o1",
              "text": "DNA"
            },
            {
              "id": "o2",
              "text": "mRNA"
            },
            {
              "id": "o3",
              "text": "新蛋白質"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "環腺苷酶將ATP轉成cAMP，接著調節PKA。",
          "hint": "回看cAMP的形成步驟。",
          "feedbackCorrect": "環腺苷酶將ATP轉成cAMP，接著調節PKA。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "hormone-basics-level-3-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L4",
      "title": "另一條膜傳訊路徑",
      "summary": "PLC路徑形成IP3與DAG，分別促鈣動員及活化PKC。",
      "items": "PLC路徑形成IP3與DAG，分別促鈣動員及活化PKC。",
      "states": [
        {
          "id": "p1",
          "btnText": "PLC與分支",
          "img": "figures/hormone-basics-04.svg",
          "ratio": "4 / 3",
          "caption": "水溶性激素還有另一條膜上路徑，由磷脂酶 C（PLC，切開膜上分子的酶）啟動。它會做出 IP3 與 DAG 兩個傳訊分子，分兩路影響細胞反應。",
          "highlightNums": [
            "1",
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "PLC路徑",
              "func": "產生兩類訊息"
            },
            {
              "num": "2",
              "name": "IP3",
              "func": "促鈣動員"
            },
            {
              "num": "3",
              "name": "DAG",
              "func": "活化PKC"
            },
            {
              "num": "4",
              "name": "PKC",
              "func": "DAG路徑的作用對象"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L4-p1"
        },
        {
          "id": "p2",
          "btnText": "IP3與鈣",
          "img": "figures/hormone-basics-04.svg",
          "ratio": "4 / 3",
          "caption": "在 PLC 路徑中，IP3（纖維醇三磷酸）這一支負責促鈣動員，讓細胞內可用鈣離子增加。它和另一支 DAG 各管不同工作。",
          "highlightNums": [
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "PLC路徑",
              "func": "產生兩類訊息"
            },
            {
              "num": "2",
              "name": "IP3",
              "func": "促鈣動員"
            },
            {
              "num": "3",
              "name": "DAG",
              "func": "活化PKC"
            },
            {
              "num": "4",
              "name": "PKC",
              "func": "DAG路徑的作用對象"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L4-p2"
        },
        {
          "id": "p3",
          "btnText": "DAG與PKC",
          "img": "figures/hormone-basics-04.svg",
          "ratio": "4 / 3",
          "caption": "PLC 路徑的另一支 DAG 會活化蛋白質激酶 C（PKC），讓細胞起反應。相對地，cAMP 路徑調節的是蛋白質激酶 A（PKA）。",
          "highlightNums": [
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "PLC路徑",
              "func": "產生兩類訊息"
            },
            {
              "num": "2",
              "name": "IP3",
              "func": "促鈣動員"
            },
            {
              "num": "3",
              "name": "DAG",
              "func": "活化PKC"
            },
            {
              "num": "4",
              "name": "PKC",
              "func": "DAG路徑的作用對象"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L4-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "PLC路徑中，促進鈣動員的是哪一項？",
          "options": [
            {
              "id": "o0",
              "text": "IP3"
            },
            {
              "id": "o1",
              "text": "DAG"
            },
            {
              "id": "o2",
              "text": "細胞外DNA"
            },
            {
              "id": "o3",
              "text": "外分泌導管"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "PLC路徑形成IP3與DAG，IP3促鈣動員。",
          "hint": "比較PLC的兩個分支。",
          "feedbackCorrect": "PLC路徑形成IP3與DAG，IP3促鈣動員。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "hormone-basics-level-4-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "在PLC的IP3與DAG傳訊路徑中，DAG活化何者？",
          "options": [
            {
              "id": "o0",
              "text": "PKC"
            },
            {
              "id": "o1",
              "text": "PKA"
            },
            {
              "id": "o2",
              "text": "DNA轉錄本身"
            },
            {
              "id": "o3",
              "text": "膜外的外分泌導管"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "DAG活化PKC；cAMP路徑則調節PKA。",
          "hint": "回想磷脂酶C路徑的分支與下游激酶。",
          "feedbackCorrect": "DAG活化PKC；cAMP路徑則調節PKA。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "hormone-basics-level-4-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L5",
      "title": "細胞內接受器與基因作用",
      "summary": "類固醇與甲狀腺激素可經細胞內接受器調節DNA轉錄、新蛋白形成。",
      "items": "類固醇與甲狀腺激素可經細胞內接受器調節DNA轉錄、新蛋白形成。",
      "states": [
        {
          "id": "p1",
          "btnText": "進入細胞",
          "img": "figures/hormone-basics-05.svg",
          "ratio": "4 / 3",
          "caption": "類固醇與甲狀腺激素能穿過細胞膜進到細胞裡，接上細胞內接受器。它們會影響基因表現（決定細胞做哪些蛋白質），走法跟膜接受器不同。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "脂溶性激素",
              "func": "可通過細胞膜"
            },
            {
              "num": "2",
              "name": "細胞內接受器",
              "func": "接受訊息"
            },
            {
              "num": "3",
              "name": "DNA轉錄",
              "func": "形成mRNA"
            },
            {
              "num": "4",
              "name": "新蛋白質",
              "func": "改變細胞功能"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L5-p1"
        },
        {
          "id": "p2",
          "btnText": "轉錄與蛋白質",
          "img": "figures/hormone-basics-05.svg",
          "ratio": "4 / 3",
          "caption": "激素接上細胞內接受器後，會調節 DNA 轉錄（把基因抄成 mRNA 藍圖），再做出新蛋白質來改變細胞功能。圖中虛線圓是含 DNA 的細胞核，橘色波浪線是 mRNA，會到核外接上棕色核糖體。",
          "highlightNums": [
            "2",
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "脂溶性激素",
              "func": "可通過細胞膜"
            },
            {
              "num": "2",
              "name": "細胞內接受器",
              "func": "接受訊息"
            },
            {
              "num": "3",
              "name": "DNA轉錄",
              "func": "形成mRNA"
            },
            {
              "num": "4",
              "name": "新蛋白質",
              "func": "改變細胞功能"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L5-p2"
        },
        {
          "id": "p3",
          "btnText": "不是所有胺類都相同",
          "img": "figures/hormone-basics-05.svg",
          "ratio": "4 / 3",
          "caption": "類固醇和甲狀腺激素都能進細胞影響基因；同樣屬胺類的兒茶酚胺卻進不去，必須走膜表面接受器。化學分類同一類，不代表進入細胞的方式相同。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "脂溶性激素",
              "func": "可通過細胞膜"
            },
            {
              "num": "2",
              "name": "細胞內接受器",
              "func": "接受訊息"
            },
            {
              "num": "3",
              "name": "DNA轉錄",
              "func": "形成mRNA"
            },
            {
              "num": "4",
              "name": "新蛋白質",
              "func": "改變細胞功能"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L5-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "類固醇與甲狀腺激素進入細胞後，可透過何者影響基因表現？",
          "options": [
            {
              "id": "o0",
              "text": "細胞內接受器"
            },
            {
              "id": "o1",
              "text": "外分泌導管"
            },
            {
              "id": "o2",
              "text": "所有細胞外的cAMP"
            },
            {
              "id": "o3",
              "text": "僅由DAG替代全部接受器"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "兩者可通過膜，藉細胞內接受器影響基因表現。",
          "hint": "先想訊息能否進入細胞。",
          "feedbackCorrect": "兩者可通過膜，藉細胞內接受器影響基因表現。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "hormone-basics-level-5-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "在細胞內接受器調節基因表現的路徑中，DNA轉錄之後會形成哪一項？",
          "options": [
            {
              "id": "o0",
              "text": "mRNA與新蛋白質"
            },
            {
              "id": "o1",
              "text": "外分泌導管與汗"
            },
            {
              "id": "o2",
              "text": "所有激素共同的細胞外cAMP"
            },
            {
              "id": "o3",
              "text": "只產生DAG而不改變蛋白質"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "激素作用後可調節DNA轉錄，形成mRNA及新蛋白質。",
          "hint": "把轉錄接到細胞功能。",
          "feedbackCorrect": "激素作用後可調節DNA轉錄，形成mRNA及新蛋白質。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "hormone-basics-level-5-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L6",
      "title": "輸出會回頭影響刺激",
      "summary": "負回饋減弱原刺激，正回饋加強原刺激；正負不是好壞的評價。",
      "items": "負回饋減弱原刺激，正回饋加強原刺激；正負不是好壞的評價。",
      "states": [
        {
          "id": "p1",
          "btnText": "負回饋",
          "img": "figures/hormone-basics-06.svg",
          "ratio": "4 / 3",
          "caption": "大多數維持身體穩定的調節屬負回饋：做出反應後，會回頭減弱原本的刺激。例如血糖太高時胰島素分泌增加，把血糖降回正常範圍。圖中上方紅色虛線為負回饋，減號代表抑制。",
          "highlightNums": [
            "1",
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "原刺激",
              "func": "回饋比較的起點"
            },
            {
              "num": "2",
              "name": "反應",
              "func": "觀察作用結果"
            },
            {
              "num": "3",
              "name": "負回饋",
              "func": "減弱原刺激"
            },
            {
              "num": "4",
              "name": "正回饋",
              "func": "加強原刺激"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L6-p1"
        },
        {
          "id": "p2",
          "btnText": "正回饋",
          "img": "figures/hormone-basics-06.svg",
          "ratio": "4 / 3",
          "caption": "正回饋的反應會讓原刺激越來越強，例如分娩時催產素讓收縮更強。這裡的「正」和「負」只代表作用方向，不是好壞評價。圖中下方綠色虛線為正回饋，加號代表加強。",
          "highlightNums": [
            "1",
            "2",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "原刺激",
              "func": "回饋比較的起點"
            },
            {
              "num": "2",
              "name": "反應",
              "func": "觀察作用結果"
            },
            {
              "num": "3",
              "name": "負回饋",
              "func": "減弱原刺激"
            },
            {
              "num": "4",
              "name": "正回饋",
              "func": "加強原刺激"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L6-p2"
        },
        {
          "id": "p3",
          "btnText": "長路徑與短路徑",
          "img": "figures/hormone-basics-06.svg",
          "ratio": "4 / 3",
          "caption": "回饋路徑依訊號從哪裡回頭，分成長短兩種。下游周邊腺體的激素回頭作用到腦下垂體或下視丘，叫長路徑；腦下垂體的激素回頭作用到下視丘，叫短路徑。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "原刺激",
              "func": "回饋比較的起點"
            },
            {
              "num": "2",
              "name": "反應",
              "func": "觀察作用結果"
            },
            {
              "num": "3",
              "name": "負回饋",
              "func": "減弱原刺激"
            },
            {
              "num": "4",
              "name": "正回饋",
              "func": "加強原刺激"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "hormone-basics-node-L6-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "某反應的結果會減弱原來刺激，應歸為哪一類？",
          "options": [
            {
              "id": "o0",
              "text": "負回饋"
            },
            {
              "id": "o1",
              "text": "正回饋"
            },
            {
              "id": "o2",
              "text": "外分泌導管"
            },
            {
              "id": "o3",
              "text": "化學分類"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "負回饋減弱原刺激，正回饋加強原刺激。",
          "hint": "判斷結果與原刺激的方向。",
          "feedbackCorrect": "負回饋減弱原刺激，正回饋加強原刺激。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "hormone-basics-level-6-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "垂體激素回到下視丘，屬於哪一種回饋路徑？",
          "options": [
            {
              "id": "o0",
              "text": "短路徑"
            },
            {
              "id": "o1",
              "text": "長路徑"
            },
            {
              "id": "o2",
              "text": "外分泌導管路徑"
            },
            {
              "id": "o3",
              "text": "PLC形成DAG的步驟"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "垂體激素回下視丘為短路徑；周邊激素回上游為長路徑。",
          "hint": "比較訊息的起點與回到的位置。",
          "feedbackCorrect": "垂體激素回下視丘為短路徑；周邊激素回上游為長路徑。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "hormone-basics-level-6-2",
          "quizNoFigure": true
        }
      ]
    }
  ],
  "encouragement": {
    "correct": [
      "答對！這題你判斷得很穩 👍",
      "漂亮，觀念抓得很準 🎯",
      "沒錯，你已經把重點串起來了 🔗",
      "正確！這種判斷，以後在臨床很用得上 🩺",
      "對了！你的推理一步一步都站得住 🧠",
      "好眼力，陷阱選項沒騙到你 👀",
      "答對了，這題其實不簡單喔 ✨",
      "很好，保持這個節奏 🎵",
      "正確！看得出你有認真讀過 📖",
      "完全正確，給自己按個讚 👏",
      "沒錯！記住現在這個感覺 💡",
      "精準！下一題也交給你了 🚀",
      "答對！你的大腦今天狀態很好 ⚡",
      "正確，這個觀念你已經是自己的了 🌱"
    ],
    "levelPass": [
      "又破一關！你正在一塊一塊拼出完整的地圖 🧩",
      "這一關的重點，已經收進你的口袋了 🎒",
      "學習就是這樣，一關一關慢慢變強 💪",
      "累了就休息一下，你的進度都幫你記著 ☕",
      "今天的專注，就是之後考試時的底氣 🔥",
      "每多懂一點，將來照顧病人就多一分把握 💙",
      "很穩！下一關會用到剛剛學的東西喔 🔜",
      "把剛學的名詞小聲唸一次，會記得更牢 🗣️",
      "你比剛開始的自己，又多懂了一些 📈",
      "難的地方你都撐過來了，給自己一點掌聲 👏",
      "這一關過得漂亮，繼續往前走吧 🌟",
      "記不住也沒關係，總圖隨時可以回來複習 🗺️"
    ],
    "finish": "從訊息的輸送、接受到回饋，把激素的作用串起來。"
  },
  "ending": {
    "prompt": "重點整理",
    "steps": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "判斷標的細胞時，下列哪個條件最直接？",
        "options": [
          {
            "id": "o0",
            "text": "具有專一接受器"
          },
          {
            "id": "o1",
            "text": "都具有外分泌導管"
          },
          {
            "id": "o2",
            "text": "必定只回應高濃度激素"
          },
          {
            "id": "o3",
            "text": "一定製造相同數量的新蛋白質"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "標的細胞的條件是具專一接受器。",
        "hint": "",
        "feedbackCorrect": "標的細胞的條件是具專一接受器。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-ending-1",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "激素與cAMP的角色配對何者正確？",
        "options": [
          {
            "id": "o0",
            "text": "激素第一、cAMP第二"
          },
          {
            "id": "o1",
            "text": "激素第二、cAMP第一"
          },
          {
            "id": "o2",
            "text": "兩者皆為外分泌導管"
          },
          {
            "id": "o3",
            "text": "兩者都只在細胞核外的血液中作用"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "激素為第一傳訊者，cAMP等為第二。",
        "hint": "",
        "feedbackCorrect": "激素為第一傳訊者，cAMP等為第二。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-ending-2",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "回饋的正與負，描述的是什麼？",
        "options": [
          {
            "id": "o0",
            "text": "反應加強或減弱原刺激"
          },
          {
            "id": "o1",
            "text": "激素對人有益或有害"
          },
          {
            "id": "o2",
            "text": "激素一定增加或完全消失"
          },
          {
            "id": "o3",
            "text": "標的細胞一定有或沒有細胞核"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "正負是作用方向，不是好壞評價。",
        "hint": "",
        "feedbackCorrect": "正負是作用方向，不是好壞評價。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-ending-3",
        "quizNoFigure": true
      }
    ],
    "completeMessage": "從訊息的輸送、接受到回饋，把激素的作用串起來。"
  },
  "truefalse": [
    {
      "id": "hormone-basics-tf-1",
      "statement": "激素經血流到達，就表示所有細胞都會有相同反應。",
      "answer": false,
      "feedback": "激素到達不代表所有細胞都有相同接受器與反應。",
      "template": "choice",
      "mode": "single",
      "prompt": "激素經血流到達，就表示所有細胞都會有相同反應。",
      "feedbackWrong": "激素到達不代表所有細胞都有相同接受器與反應。",
      "feedbackCorrect": "激素到達不代表所有細胞都有相同接受器與反應。",
      "options": [
        {
          "id": true,
          "text": "對"
        },
        {
          "id": false,
          "text": "錯"
        }
      ],
      "bankEligible": false
    },
    {
      "id": "hormone-basics-tf-2",
      "statement": "甲狀腺素具有脂溶性，但化學分類屬於胺類。",
      "answer": true,
      "feedback": "甲狀腺素屬胺類而有脂溶性。",
      "template": "choice",
      "mode": "single",
      "prompt": "甲狀腺素具有脂溶性，但化學分類屬於胺類。",
      "feedbackWrong": "甲狀腺素屬胺類而有脂溶性。",
      "feedbackCorrect": "甲狀腺素屬胺類而有脂溶性。",
      "options": [
        {
          "id": true,
          "text": "對"
        },
        {
          "id": false,
          "text": "錯"
        }
      ],
      "bankEligible": false
    },
    {
      "id": "hormone-basics-tf-3",
      "statement": "負回饋會加強原來的刺激。",
      "answer": false,
      "feedback": "負回饋減弱原刺激，正回饋才加強。",
      "template": "choice",
      "mode": "single",
      "prompt": "負回饋會加強原來的刺激。",
      "feedbackWrong": "負回饋減弱原刺激，正回饋才加強。",
      "feedbackCorrect": "負回饋減弱原刺激，正回饋才加強。",
      "options": [
        {
          "id": true,
          "text": "對"
        },
        {
          "id": false,
          "text": "錯"
        }
      ],
      "bankEligible": false
    }
  ],
  "assessment": {
    "intro": "六關完成了。接下來先做先備確認，再把概念用在短情境中；答錯可以回到對應關卡複習。",
    "foundation": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "下列哪一種傳遞符合內分泌？",
        "options": [
          {
            "id": "o0",
            "text": "激素經血液到達標的細胞"
          },
          {
            "id": "o1",
            "text": "汗經導管到皮膚"
          },
          {
            "id": "o2",
            "text": "cAMP取代血液輸送所有激素"
          },
          {
            "id": "o3",
            "text": "激素只沿外分泌導管進入細胞核"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "內分泌以血液輸送激素。",
        "hint": "",
        "feedbackCorrect": "內分泌以血液輸送激素。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-foundation-q01",
        "quizNoFigure": true,
        "revisitLevel": "L1",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "下列哪一類激素為膽固醇衍生？",
        "options": [
          {
            "id": "o0",
            "text": "類固醇類"
          },
          {
            "id": "o1",
            "text": "胜肽與蛋白質類"
          },
          {
            "id": "o2",
            "text": "所有胺類"
          },
          {
            "id": "o3",
            "text": "所有第二傳訊者"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "依激素化學分類，類固醇類為膽固醇衍生。",
        "hint": "",
        "feedbackCorrect": "依激素化學分類，類固醇類為膽固醇衍生。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-foundation-q02",
        "quizNoFigure": true,
        "revisitLevel": "L2",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "cAMP路徑的激酶調節對象是何者？",
        "options": [
          {
            "id": "o0",
            "text": "PKA"
          },
          {
            "id": "o1",
            "text": "PKC"
          },
          {
            "id": "o2",
            "text": "外分泌導管"
          },
          {
            "id": "o3",
            "text": "DNA本身就是膜接受器"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "cAMP路徑調節PKA。",
        "hint": "",
        "feedbackCorrect": "cAMP路徑調節PKA。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-foundation-q03",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "PLC路徑形成的兩個分支為何？",
        "options": [
          {
            "id": "o0",
            "text": "IP3與DAG"
          },
          {
            "id": "o1",
            "text": "ATP與外分泌導管"
          },
          {
            "id": "o2",
            "text": "DNA與類固醇"
          },
          {
            "id": "o3",
            "text": "cAMP與甲狀腺素"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "PLC路徑形成IP3與DAG。",
        "hint": "",
        "feedbackCorrect": "PLC路徑形成IP3與DAG。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-foundation-q04",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "細胞內接受器途徑可改變下列哪一個步驟？",
        "options": [
          {
            "id": "o0",
            "text": "DNA轉錄與新蛋白質形成"
          },
          {
            "id": "o1",
            "text": "只改外分泌導管口徑"
          },
          {
            "id": "o2",
            "text": "所有激素都改為膜外傳訊"
          },
          {
            "id": "o3",
            "text": "使所有胺類都成為類固醇"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "激素經接受器可調節DNA轉錄與新蛋白質形成。",
        "hint": "",
        "feedbackCorrect": "激素經接受器可調節DNA轉錄與新蛋白質形成。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-foundation-q05",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "周邊激素回到垂體或下視丘，屬於何者？",
        "options": [
          {
            "id": "o0",
            "text": "長路徑回饋"
          },
          {
            "id": "o1",
            "text": "短路徑回饋"
          },
          {
            "id": "o2",
            "text": "外分泌"
          },
          {
            "id": "o3",
            "text": "細胞內PLC分支"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "周邊激素回上游為長路徑。",
        "hint": "",
        "feedbackCorrect": "周邊激素回上游為長路徑。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-foundation-q06",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 45
      }
    ],
    "case": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "同一激素經血液送到兩種具有相同接受器的細胞，下列對細胞反應的描述何者正確？",
        "options": [
          {
            "id": "o0",
            "text": "仍可能產生不同反應"
          },
          {
            "id": "o1",
            "text": "一定只有完全相同反應"
          },
          {
            "id": "o2",
            "text": "兩種細胞必須改用導管接收"
          },
          {
            "id": "o3",
            "text": "一定與接受器無關"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "具相同接受器的不同細胞，對同一激素也可能有不同反應。",
        "hint": "",
        "feedbackCorrect": "具相同接受器的不同細胞，對同一激素也可能有不同反應。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-case-q01",
        "quizNoFigure": true,
        "revisitLevel": "L1",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "有人因甲狀腺素可進細胞，就把它列為類固醇。應如何修正？",
        "options": [
          {
            "id": "o0",
            "text": "化學分類屬胺類，溶解性另判"
          },
          {
            "id": "o1",
            "text": "既然脂溶性就一定是類固醇"
          },
          {
            "id": "o2",
            "text": "所有胺類都不能進細胞"
          },
          {
            "id": "o3",
            "text": "所有胺類都只走cAMP"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "甲狀腺素屬胺類但為脂溶性，兩條分類軸線不同。",
        "hint": "",
        "feedbackCorrect": "甲狀腺素屬胺類但為脂溶性，兩條分類軸線不同。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-case-q02",
        "quizNoFigure": true,
        "revisitLevel": "L2",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "一條路徑把ATP變成細胞內的cAMP，再調節激酶。這裡cAMP扮演什麼角色？",
        "options": [
          {
            "id": "o0",
            "text": "第二傳訊者"
          },
          {
            "id": "o1",
            "text": "外分泌導管"
          },
          {
            "id": "o2",
            "text": "腺體分泌的第一傳訊者"
          },
          {
            "id": "o3",
            "text": "細胞膜本身"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "cAMP為細胞內第二傳訊者。",
        "hint": "",
        "feedbackCorrect": "cAMP為細胞內第二傳訊者。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-case-q03",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "觀察到激素作用後出現mRNA與新蛋白質，應先連結到哪種已學路徑？",
        "options": [
          {
            "id": "o0",
            "text": "細胞內接受器調節基因表現"
          },
          {
            "id": "o1",
            "text": "激素只在血液中充當DAG"
          },
          {
            "id": "o2",
            "text": "只有外分泌導管的輸送"
          },
          {
            "id": "o3",
            "text": "所有激素只調節PKC"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "細胞內接受器途徑可調節DNA轉錄，形成mRNA及新蛋白質。",
        "hint": "",
        "feedbackCorrect": "細胞內接受器途徑可調節DNA轉錄，形成mRNA及新蛋白質。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-case-q04",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "某生理反應越進行，越加強原來刺激。判斷時應選哪個概念？",
        "options": [
          {
            "id": "o0",
            "text": "正回饋"
          },
          {
            "id": "o1",
            "text": "負回饋"
          },
          {
            "id": "o2",
            "text": "激素化學分類"
          },
          {
            "id": "o3",
            "text": "導管輸送"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "正回饋加強原刺激，不能把正負當作好壞。",
        "hint": "",
        "feedbackCorrect": "正回饋加強原刺激，不能把正負當作好壞。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "hormone-basics-case-q05",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 60
      }
    ],
    "passMessage": "兩階段都完成了！",
    "failMessage": "這一題再想一想，回顧後從本階段第一題重新開始。",
    "requireFigures": true
  },
  "tracking": {
    "nodeIds": [
      "hormone-basics-node-L1-p1",
      "hormone-basics-node-L1-p2",
      "hormone-basics-node-L1-p3",
      "hormone-basics-node-L2-p1",
      "hormone-basics-node-L2-p2",
      "hormone-basics-node-L2-p3",
      "hormone-basics-node-L3-p1",
      "hormone-basics-node-L3-p2",
      "hormone-basics-node-L3-p3",
      "hormone-basics-node-L4-p1",
      "hormone-basics-node-L4-p2",
      "hormone-basics-node-L4-p3",
      "hormone-basics-node-L5-p1",
      "hormone-basics-node-L5-p2",
      "hormone-basics-node-L5-p3",
      "hormone-basics-node-L6-p1",
      "hormone-basics-node-L6-p2",
      "hormone-basics-node-L6-p3"
    ],
    "questionIds": {
      "levels": {
        "L1": [
          "hormone-basics-level-1-1",
          "hormone-basics-level-1-2"
        ],
        "L2": [
          "hormone-basics-level-2-1",
          "hormone-basics-level-2-2"
        ],
        "L3": [
          "hormone-basics-level-3-1",
          "hormone-basics-level-3-2"
        ],
        "L4": [
          "hormone-basics-level-4-1",
          "hormone-basics-level-4-2"
        ],
        "L5": [
          "hormone-basics-level-5-1",
          "hormone-basics-level-5-2"
        ],
        "L6": [
          "hormone-basics-level-6-1",
          "hormone-basics-level-6-2"
        ]
      },
      "ending": [
        "hormone-basics-ending-1",
        "hormone-basics-ending-2",
        "hormone-basics-ending-3"
      ],
      "truefalse": [
        "hormone-basics-tf-1",
        "hormone-basics-tf-2",
        "hormone-basics-tf-3"
      ],
      "foundation": [
        "hormone-basics-foundation-q01",
        "hormone-basics-foundation-q02",
        "hormone-basics-foundation-q03",
        "hormone-basics-foundation-q04",
        "hormone-basics-foundation-q05",
        "hormone-basics-foundation-q06"
      ],
      "case": [
        "hormone-basics-case-q01",
        "hormone-basics-case-q02",
        "hormone-basics-case-q03",
        "hormone-basics-case-q04",
        "hormone-basics-case-q05"
      ]
    },
    "nodeTotal": 18,
    "questionTotal": 29
  }
};
