window.MaterialShellContent = {
  "title": "腎上腺",
  "slug": "adrenal",
  "activityId": "endo-adrenal-v1",
  "materialVersion": "adrenal-ag1",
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
    "prompt": "先分清激素的種類與接力方式，再找到腎上腺，看皮質三帶、醛固酮與它的對手心房利鈉尿肽（ANP），接著是髓質與兒茶酚胺、糖皮素（題庫稱糖皮質激素）與腎上腺皮質軸，最後對照分泌過多或不足。"
  },
  "levels": [
    {
      "id": "L1",
      "title": "基礎背景：激素的種類與接力",
      "summary": "先分清類固醇與胺類激素的作用入口，再複習激素軸與負回饋。",
      "items": "先分清類固醇與胺類激素的作用入口，再複習激素軸與負回饋。",
      "noFigure": true,
      "body": "① 激素依化學結構分三類：胺類（如兒茶酚胺）、胜肽與蛋白質類、類固醇類。醛固酮與性激素屬類固醇，由膽固醇衍生；前列腺素則屬二十碳不飽和脂肪酸系列，可作局部激素。\n② 類固醇可通過細胞膜，經細胞內接受器影響基因表現；兒茶酚胺則作用在細胞膜表面的接受器。\n③ 很多激素是三層接力：下視丘 → 腦下垂體前葉 → 周邊腺體。周邊激素回到垂體或下視丘，叫長路徑回饋；垂體激素回到下視丘，叫短路徑回饋；多數恆定調節屬負回饋，反應會減弱原刺激。",
      "nodeId": "adrenal-node-L1-text",
      "states": [],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "醛固酮在化學分類上屬於哪一類激素？",
          "options": [
            {
              "id": "o0",
              "text": "類固醇類"
            },
            {
              "id": "o1",
              "text": "胺類"
            },
            {
              "id": "o2",
              "text": "胜肽與蛋白質類"
            },
            {
              "id": "o3",
              "text": "二十碳不飽和脂肪酸"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "醛固酮與性激素屬類固醇，由膽固醇衍生。",
          "hint": "醛固酮和性激素是同一類。",
          "feedbackCorrect": "醛固酮與性激素屬類固醇，由膽固醇衍生。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "adrenal-level-1-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "兒茶酚胺主要作用在標的細胞的哪裡？",
          "options": [
            {
              "id": "o0",
              "text": "細胞膜表面的接受器"
            },
            {
              "id": "o1",
              "text": "細胞內接受器"
            },
            {
              "id": "o2",
              "text": "先通過細胞膜再影響基因表現"
            },
            {
              "id": "o3",
              "text": "不需要接受器"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "兒茶酚胺作用在細胞膜表面的接受器；類固醇才經細胞內接受器影響基因表現。",
          "hint": "它和類固醇的作用入口不同。",
          "feedbackCorrect": "兒茶酚胺作用在細胞膜表面的接受器；類固醇才經細胞內接受器影響基因表現。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "adrenal-level-1-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "周邊腺體的激素回到腦下垂體或下視丘調節上游，稱為哪一種回饋路徑？",
          "options": [
            {
              "id": "o0",
              "text": "長路徑"
            },
            {
              "id": "o1",
              "text": "短路徑"
            },
            {
              "id": "o2",
              "text": "三層接力"
            },
            {
              "id": "o3",
              "text": "不涉及回饋"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "周邊激素回到垂體或下視丘是長路徑；垂體激素回到下視丘是短路徑。",
          "hint": "看訊息是從周邊回來，還是從垂體回來。",
          "feedbackCorrect": "周邊激素回到垂體或下視丘是長路徑；垂體激素回到下視丘是短路徑。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "adrenal-level-1-3",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L2",
      "title": "腎上方的兩層腺體",
      "summary": "腎上腺左右各一，在腎的上方；外層皮質分泌類固醇，內層髓質分泌兒茶酚胺。",
      "items": "腎上腺左右各一，在腎的上方；外層皮質分泌類固醇，內層髓質分泌兒茶酚胺。",
      "states": [
        {
          "id": "p1",
          "btnText": "腎的上方",
          "img": "figures/adrenal-01.svg",
          "ratio": "4 / 3",
          "caption": "腎上腺左右各一，位於腎的上方，是腹膜後器官。右側呈錐體狀，左側呈半月形。",
          "highlightNums": [
            "1",
            "2",
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "右腎上腺",
              "func": "錐體狀"
            },
            {
              "num": "2",
              "name": "左腎上腺",
              "func": "半月形"
            },
            {
              "num": "3",
              "name": "右腎",
              "func": "腎上腺下方"
            },
            {
              "num": "4",
              "name": "左腎",
              "func": "腎上腺下方"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L2-p1"
        },
        {
          "id": "p2",
          "btnText": "外皮內髓",
          "img": "figures/adrenal-02.svg",
          "ratio": "4 / 3",
          "caption": "腎上腺分外層的皮質與內層的髓質。皮質來自中胚層、分泌類固醇；髓質來自外胚層、分泌兒茶酚胺。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "皮質",
              "func": "外層"
            },
            {
              "num": "2",
              "name": "髓質",
              "func": "內層"
            },
            {
              "num": "3",
              "name": "絲球帶",
              "func": "皮質最外"
            },
            {
              "num": "4",
              "name": "束狀帶",
              "func": "皮質中間"
            },
            {
              "num": "5",
              "name": "網狀帶",
              "func": "皮質最內"
            },
            {
              "num": "6",
              "name": "嗜鉻細胞",
              "func": "髓質細胞"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L2-p2"
        },
        {
          "id": "p3",
          "btnText": "不是腎的一部分",
          "img": "figures/adrenal-01.svg",
          "ratio": "4 / 3",
          "caption": "腎上腺在腎的上方，不是腎臟皮質、髓質的一部分。腎上腺的皮質與髓質也是兩個不同的內分泌構造。",
          "highlightNums": [
            "1",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "右腎上腺",
              "func": "錐體狀"
            },
            {
              "num": "2",
              "name": "左腎上腺",
              "func": "半月形"
            },
            {
              "num": "3",
              "name": "右腎",
              "func": "腎上腺下方"
            },
            {
              "num": "4",
              "name": "左腎",
              "func": "腎上腺下方"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L2-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "圖中哪一個編號是呈半月形的左腎上腺？",
          "options": [
            {
              "id": "o0",
              "text": "2"
            },
            {
              "id": "o1",
              "text": "1"
            },
            {
              "id": "o2",
              "text": "3"
            },
            {
              "id": "o3",
              "text": "4"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "左腎上腺呈半月形（2），右腎上腺呈錐體狀（1）。",
          "hint": "先找腎的上方，再比較左右兩側的形狀。",
          "feedbackCorrect": "左腎上腺呈半月形（2），右腎上腺呈錐體狀（1）。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "adrenal-level-2-1",
          "quizFigure": {
            "img": "figures/adrenal-01.svg",
            "ratio": "4 / 3",
            "legendMode": "none"
          }
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "腎上腺髓質分泌哪一類激素？",
          "options": [
            {
              "id": "o0",
              "text": "兒茶酚胺"
            },
            {
              "id": "o1",
              "text": "類固醇"
            },
            {
              "id": "o2",
              "text": "二十碳不飽和脂肪酸"
            },
            {
              "id": "o3",
              "text": "胜肽與蛋白質類"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "髓質分泌兒茶酚胺，皮質分泌類固醇。",
          "hint": "外皮內髓，產物類別不同。",
          "feedbackCorrect": "髓質分泌兒茶酚胺，皮質分泌類固醇。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "adrenal-level-2-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L3",
      "title": "皮質三帶與產物",
      "summary": "皮質由外至內分絲球帶、束狀帶、網狀帶，分別以分泌礦皮素（題庫稱鹽皮質激素）、糖皮素（糖皮質激素）與性激素為主。",
      "items": "皮質由外至內分絲球帶、束狀帶、網狀帶，分別以分泌礦皮素（題庫稱鹽皮質激素）、糖皮素（糖皮質激素）與性激素為主。",
      "states": [
        {
          "id": "p1",
          "btnText": "由外到內",
          "img": "figures/adrenal-02.svg",
          "ratio": "4 / 3",
          "caption": "腎上腺皮質由外至內分絲球帶、束狀帶、網狀帶。束狀帶在中間而且最寬；三帶都是皮質，髓質不算最內一帶。",
          "highlightNums": [
            "3",
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "皮質",
              "func": "外層"
            },
            {
              "num": "2",
              "name": "髓質",
              "func": "內層"
            },
            {
              "num": "3",
              "name": "絲球帶",
              "func": "皮質最外"
            },
            {
              "num": "4",
              "name": "束狀帶",
              "func": "皮質中間"
            },
            {
              "num": "5",
              "name": "網狀帶",
              "func": "皮質最內"
            },
            {
              "num": "6",
              "name": "嗜鉻細胞",
              "func": "髓質細胞"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L3-p1"
        },
        {
          "id": "p2",
          "btnText": "三帶三產物",
          "img": "figures/adrenal-02.svg",
          "ratio": "4 / 3",
          "caption": "絲球帶分泌礦皮素（鹽皮質激素），束狀帶分泌糖皮素（糖皮質激素），網狀帶以性激素為主，包括雄性激素（題庫稱雄激素）與動情激素。「主要」不等於「唯一」。",
          "highlightNums": [
            "3",
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "皮質",
              "func": "外層"
            },
            {
              "num": "2",
              "name": "髓質",
              "func": "內層"
            },
            {
              "num": "3",
              "name": "絲球帶",
              "func": "皮質最外"
            },
            {
              "num": "4",
              "name": "束狀帶",
              "func": "皮質中間"
            },
            {
              "num": "5",
              "name": "網狀帶",
              "func": "皮質最內"
            },
            {
              "num": "6",
              "name": "嗜鉻細胞",
              "func": "髓質細胞"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L3-p2"
        },
        {
          "id": "p3",
          "btnText": "皮質與醛固酮",
          "img": "figures/adrenal-02.svg",
          "ratio": "4 / 3",
          "caption": "血管收縮素II可作用於腎上腺皮質釋出醛固酮，使遠曲小管及集尿管再吸收Na⁺增加、尿量減少。醛固酮受促腎上腺皮質素（ACTH）與腎素—血管收縮素系統調節：低血壓刺激近腎絲球細胞分泌腎素，最後促進醛固酮分泌。",
          "highlightNums": [
            "1"
          ],
          "legends": [
            {
              "num": "1",
              "name": "皮質",
              "func": "外層"
            },
            {
              "num": "2",
              "name": "髓質",
              "func": "內層"
            },
            {
              "num": "3",
              "name": "絲球帶",
              "func": "皮質最外"
            },
            {
              "num": "4",
              "name": "束狀帶",
              "func": "皮質中間"
            },
            {
              "num": "5",
              "name": "網狀帶",
              "func": "皮質最內"
            },
            {
              "num": "6",
              "name": "嗜鉻細胞",
              "func": "髓質細胞"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L3-p3"
        },
        {
          "id": "p4",
          "btnText": "對手：心房利鈉尿肽",
          "img": "figures/adrenal-02.svg",
          "ratio": "4 / 3",
          "caption": "心房利鈉尿肽（ANP）主要由心房分泌；回心血量增加、心房壁受牽張時分泌增加。它增加腎絲球過濾率、促進排鈉，並降低絲球帶釋放醛固酮、抑制腎素與抗利尿激素（ADH），作用與腎素—血管收縮素—醛固酮系統（RAAS）相反。",
          "highlightNums": [
            "1"
          ],
          "legends": [
            {
              "num": "1",
              "name": "皮質",
              "func": "外層"
            },
            {
              "num": "2",
              "name": "髓質",
              "func": "內層"
            },
            {
              "num": "3",
              "name": "絲球帶",
              "func": "皮質最外"
            },
            {
              "num": "4",
              "name": "束狀帶",
              "func": "皮質中間"
            },
            {
              "num": "5",
              "name": "網狀帶",
              "func": "皮質最內"
            },
            {
              "num": "6",
              "name": "嗜鉻細胞",
              "func": "髓質細胞"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L3-p4"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "圖中哪一個編號是分泌糖皮素的一帶？",
          "options": [
            {
              "id": "o0",
              "text": "4"
            },
            {
              "id": "o1",
              "text": "3"
            },
            {
              "id": "o2",
              "text": "5"
            },
            {
              "id": "o3",
              "text": "2"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "束狀帶（4）在皮質中間且最寬，分泌糖皮素；絲球帶（3）分泌礦皮素，網狀帶（5）分泌性激素。",
          "hint": "找皮質中間、最寬的那一帶。",
          "feedbackCorrect": "束狀帶（4）在皮質中間且最寬，分泌糖皮素；絲球帶（3）分泌礦皮素，網狀帶（5）分泌性激素。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "adrenal-level-3-1",
          "quizFigure": {
            "img": "figures/adrenal-02.svg",
            "ratio": "4 / 3",
            "legendMode": "none"
          }
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "腎上腺皮質全部受損時，下列哪一組激素的合成會受影響？",
          "options": [
            {
              "id": "o0",
              "text": "糖皮素與性激素"
            },
            {
              "id": "o1",
              "text": "糖皮素與兒茶酚胺"
            },
            {
              "id": "o2",
              "text": "礦皮素與兒茶酚胺"
            },
            {
              "id": "o3",
              "text": "只有兒茶酚胺"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "皮質三帶分泌礦皮素、糖皮素、性激素；兒茶酚胺來自髓質，不受影響。",
          "hint": "先分清哪些激素來自髓質。",
          "feedbackCorrect": "皮質三帶分泌礦皮素、糖皮素、性激素；兒茶酚胺來自髓質，不受影響。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "adrenal-level-3-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "回心血量增加、心房壁受牽張時，心房利鈉尿肽（ANP）對醛固酮分泌的影響是？",
          "options": [
            {
              "id": "o0",
              "text": "降低"
            },
            {
              "id": "o1",
              "text": "增加"
            },
            {
              "id": "o2",
              "text": "不變"
            },
            {
              "id": "o3",
              "text": "先增加後降低"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "ANP降低腎上腺絲球帶釋放醛固酮，並抑制腎素與抗利尿激素（ADH），整體作用與腎素—血管收縮素—醛固酮系統（RAAS）相反。",
          "hint": "ANP的作用和腎素—血管收縮素—醛固酮系統（RAAS）方向相反。",
          "feedbackCorrect": "ANP降低腎上腺絲球帶釋放醛固酮，並抑制腎素與抗利尿激素（ADH），整體作用與腎素—血管收縮素—醛固酮系統（RAAS）相反。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "adrenal-level-3-3",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L4",
      "title": "髓質與兒茶酚胺：戰鬥或逃跑",
      "summary": "髓質的嗜鉻細胞與交感神經同源，受節前纖維刺激釋出兒茶酚胺；兒茶酚胺讓心臟加速、動員能量並調整呼吸與消化。",
      "states": [
        {
          "id": "p1",
          "btnText": "嗜鉻細胞",
          "img": "figures/adrenal-03.svg",
          "ratio": "4 / 3",
          "caption": "腎上腺髓質由嗜鉻細胞圍繞血竇組成。嗜鉻細胞和交感節後神經元同源，可以看成交感系統的一部分。",
          "highlightNums": [
            "2",
            "3",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "交感節前纖維",
              "func": "交感神經纖維"
            },
            {
              "num": "2",
              "name": "嗜鉻細胞",
              "func": "髓質細胞"
            },
            {
              "num": "3",
              "name": "血竇",
              "func": "嗜鉻細胞圍繞"
            },
            {
              "num": "4",
              "name": "腎上腺素",
              "func": "進入血液"
            },
            {
              "num": "5",
              "name": "正腎上腺素",
              "func": "進入血液"
            },
            {
              "num": "6",
              "name": "交感節後神經元",
              "func": "對照用"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L4-p1"
        },
        {
          "id": "p2",
          "btnText": "節前纖維直達",
          "img": "figures/adrenal-03.svg",
          "ratio": "4 / 3",
          "caption": "嗜鉻細胞直接受交感節前纖維刺激，把腎上腺素與正腎上腺素釋放進血液。直接連到嗜鉻細胞的是節前纖維。",
          "highlightNums": [
            "1",
            "2",
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "交感節前纖維",
              "func": "交感神經纖維"
            },
            {
              "num": "2",
              "name": "嗜鉻細胞",
              "func": "髓質細胞"
            },
            {
              "num": "3",
              "name": "血竇",
              "func": "嗜鉻細胞圍繞"
            },
            {
              "num": "4",
              "name": "腎上腺素",
              "func": "進入血液"
            },
            {
              "num": "5",
              "name": "正腎上腺素",
              "func": "進入血液"
            },
            {
              "num": "6",
              "name": "交感節後神經元",
              "func": "對照用"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L4-p2"
        },
        {
          "id": "p3",
          "btnText": "什麼時候分泌",
          "img": "figures/adrenal-03.svg",
          "ratio": "4 / 3",
          "caption": "壓力、低血糖、低血壓與疼痛會促進髓質激素分泌。髓質分泌以腎上腺素為主，約占80%。",
          "highlightNums": [
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "交感節前纖維",
              "func": "交感神經纖維"
            },
            {
              "num": "2",
              "name": "嗜鉻細胞",
              "func": "髓質細胞"
            },
            {
              "num": "3",
              "name": "血竇",
              "func": "嗜鉻細胞圍繞"
            },
            {
              "num": "4",
              "name": "腎上腺素",
              "func": "進入血液"
            },
            {
              "num": "5",
              "name": "正腎上腺素",
              "func": "進入血液"
            },
            {
              "num": "6",
              "name": "交感節後神經元",
              "func": "對照用"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L4-p3"
        },
        {
          "id": "p4",
          "btnText": "心臟加速",
          "img": "figures/adrenal-04.svg",
          "ratio": "4 / 3",
          "caption": "兒茶酚胺增加心跳、心肌收縮力與心輸出量，和其他作用一起形成應付緊急情況的戰鬥或逃跑反應。",
          "highlightNums": [
            "1"
          ],
          "legends": [
            {
              "num": "1",
              "name": "心臟",
              "func": "目標器官"
            },
            {
              "num": "2",
              "name": "肝臟",
              "func": "目標器官"
            },
            {
              "num": "3",
              "name": "脂肪組織",
              "func": "目標器官"
            },
            {
              "num": "4",
              "name": "呼吸道",
              "func": "目標器官"
            },
            {
              "num": "5",
              "name": "胃",
              "func": "目標器官"
            },
            {
              "num": "6",
              "name": "血管",
              "func": "各器官反應不同"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L4-p4"
        },
        {
          "id": "p5",
          "btnText": "把能量拿出來",
          "img": "figures/adrenal-04.svg",
          "ratio": "4 / 3",
          "caption": "兒茶酚胺促進肝糖分解、糖質新生與脂解，讓身體在緊急時有更多能量可用。",
          "highlightNums": [
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "心臟",
              "func": "目標器官"
            },
            {
              "num": "2",
              "name": "肝臟",
              "func": "目標器官"
            },
            {
              "num": "3",
              "name": "脂肪組織",
              "func": "目標器官"
            },
            {
              "num": "4",
              "name": "呼吸道",
              "func": "目標器官"
            },
            {
              "num": "5",
              "name": "胃",
              "func": "目標器官"
            },
            {
              "num": "6",
              "name": "血管",
              "func": "各器官反應不同"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L4-p5"
        },
        {
          "id": "p6",
          "btnText": "呼吸與消化",
          "img": "figures/adrenal-04.svg",
          "ratio": "4 / 3",
          "caption": "兒茶酚胺擴張呼吸道、減慢胃排空，並使唾液腺和消化腺的分泌降低。不同器官的血管反應不同，不能說所有血管都收縮；激素作用也比單次神經刺激持久。",
          "highlightNums": [
            "4",
            "5",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "心臟",
              "func": "目標器官"
            },
            {
              "num": "2",
              "name": "肝臟",
              "func": "目標器官"
            },
            {
              "num": "3",
              "name": "脂肪組織",
              "func": "目標器官"
            },
            {
              "num": "4",
              "name": "呼吸道",
              "func": "目標器官"
            },
            {
              "num": "5",
              "name": "胃",
              "func": "目標器官"
            },
            {
              "num": "6",
              "name": "血管",
              "func": "各器官反應不同"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L4-p6"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "嗜鉻細胞主要位於何處？",
          "options": [
            {
              "id": "o0",
              "text": "腎上腺髓質"
            },
            {
              "id": "o1",
              "text": "腎上腺皮質"
            },
            {
              "id": "o2",
              "text": "腎臟髓質"
            },
            {
              "id": "o3",
              "text": "腎臟皮質"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "腎上腺髓質由嗜鉻細胞圍繞血竇組成。",
          "hint": "嗜鉻細胞分泌兒茶酚胺。",
          "feedbackCorrect": "腎上腺髓質由嗜鉻細胞圍繞血竇組成。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "adrenal-level-4-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "圖中哪一個編號是直接刺激嗜鉻細胞的神經纖維？",
          "options": [
            {
              "id": "o0",
              "text": "1"
            },
            {
              "id": "o1",
              "text": "6"
            },
            {
              "id": "o2",
              "text": "3"
            },
            {
              "id": "o3",
              "text": "2"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "直接連到嗜鉻細胞的是交感節前纖維（1）；交感節後神經元（6）是與嗜鉻細胞同源的對照。",
          "hint": "這條纖維不經過節後神經元。",
          "feedbackCorrect": "直接連到嗜鉻細胞的是交感節前纖維（1）；交感節後神經元（6）是與嗜鉻細胞同源的對照。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "adrenal-level-4-2",
          "quizFigure": {
            "img": "figures/adrenal-03.svg",
            "ratio": "4 / 3",
            "legendMode": "none"
          }
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "腎上腺素對心臟的作用是？",
          "options": [
            {
              "id": "o0",
              "text": "增加心跳與心肌收縮力"
            },
            {
              "id": "o1",
              "text": "減慢心跳、降低收縮力"
            },
            {
              "id": "o2",
              "text": "只增加心跳、不影響收縮力"
            },
            {
              "id": "o3",
              "text": "使心輸出量下降"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "兒茶酚胺增加心跳、心肌收縮力及心輸出量。",
          "hint": "想想緊急時心臟要怎麼配合。",
          "feedbackCorrect": "兒茶酚胺增加心跳、心肌收縮力及心輸出量。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "adrenal-level-4-3",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "兒茶酚胺對肝臟的作用是？",
          "options": [
            {
              "id": "o0",
              "text": "促進肝糖分解與糖質新生"
            },
            {
              "id": "o1",
              "text": "抑制肝糖分解與糖質新生"
            },
            {
              "id": "o2",
              "text": "促進肝糖分解，抑制糖質新生"
            },
            {
              "id": "o3",
              "text": "抑制肝糖分解，促進糖質新生"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "兒茶酚胺促肝糖分解與糖質新生、脂解，動員能量。",
          "hint": "緊急時需要把能量拿出來。",
          "feedbackCorrect": "兒茶酚胺促肝糖分解與糖質新生、脂解，動員能量。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "adrenal-level-4-4",
          "quizNoFigure": true
        }
      ],
      "items": "髓質的嗜鉻細胞與交感神經同源，受節前纖維刺激釋出兒茶酚胺；兒茶酚胺讓心臟加速、動員能量並調整呼吸與消化。"
    },
    {
      "id": "L5",
      "title": "糖皮素與腎上腺皮質軸",
      "summary": "促腎上腺皮質素釋放因子（CRF）促進前葉分泌促腎上腺皮質素（ACTH），ACTH刺激皮質分泌糖皮素並回饋上游；糖皮素升高血糖、抑制發炎與免疫。",
      "items": "促腎上腺皮質素釋放因子（CRF）促進前葉分泌促腎上腺皮質素（ACTH），ACTH刺激皮質分泌糖皮素並回饋上游；糖皮素升高血糖、抑制發炎與免疫。",
      "states": [
        {
          "id": "p1",
          "btnText": "下視丘到前葉",
          "img": "figures/adrenal-05.svg",
          "ratio": "4 / 3",
          "caption": "下視丘促腎上腺皮質素釋放因子（CRF）促前葉分泌促腎上腺皮質素（ACTH），ACTH刺激腎上腺皮質，糖皮素再回饋調節上游。CRF來自下視丘，ACTH來自前葉，不可互換。",
          "highlightNums": [
            "1",
            "2",
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "下視丘",
              "func": "分泌促腎上腺皮質素釋放因子（CRF）"
            },
            {
              "num": "2",
              "name": "腦下垂體前葉",
              "func": "分泌促腎上腺皮質素（ACTH）"
            },
            {
              "num": "3",
              "name": "腎上腺皮質",
              "func": "分泌糖皮素"
            },
            {
              "num": "4",
              "name": "回饋箭頭",
              "func": "回到上游"
            },
            {
              "num": "5",
              "name": "刺激因素",
              "func": "壓力、低血糖、節律"
            },
            {
              "num": "6",
              "name": "目標組織",
              "func": "肝、肌肉、脂肪、免疫"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L5-p1"
        },
        {
          "id": "p2",
          "btnText": "壓力也會啟動",
          "img": "figures/adrenal-05.svg",
          "ratio": "4 / 3",
          "caption": "壓力、低血糖及日變節律都會影響這條軸。糖皮素由束狀帶分泌，以皮質醇為主要活性來源。",
          "highlightNums": [
            "5",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "下視丘",
              "func": "分泌促腎上腺皮質素釋放因子（CRF）"
            },
            {
              "num": "2",
              "name": "腦下垂體前葉",
              "func": "分泌促腎上腺皮質素（ACTH）"
            },
            {
              "num": "3",
              "name": "腎上腺皮質",
              "func": "分泌糖皮素"
            },
            {
              "num": "4",
              "name": "回饋箭頭",
              "func": "回到上游"
            },
            {
              "num": "5",
              "name": "刺激因素",
              "func": "壓力、低血糖、節律"
            },
            {
              "num": "6",
              "name": "目標組織",
              "func": "肝、肌肉、脂肪、免疫"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L5-p2"
        },
        {
          "id": "p3",
          "btnText": "糖皮素做什麼",
          "img": "figures/adrenal-05.svg",
          "ratio": "4 / 3",
          "caption": "糖皮素促進蛋白異化、肝糖質新生與脂解，使血糖升高；也抑制發炎介質、淋巴球增生與免疫功能。抗發炎不等於增強免疫。",
          "highlightNums": [
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "下視丘",
              "func": "分泌促腎上腺皮質素釋放因子（CRF）"
            },
            {
              "num": "2",
              "name": "腦下垂體前葉",
              "func": "分泌促腎上腺皮質素（ACTH）"
            },
            {
              "num": "3",
              "name": "腎上腺皮質",
              "func": "分泌糖皮素"
            },
            {
              "num": "4",
              "name": "回饋箭頭",
              "func": "回到上游"
            },
            {
              "num": "5",
              "name": "刺激因素",
              "func": "壓力、低血糖、節律"
            },
            {
              "num": "6",
              "name": "目標組織",
              "func": "肝、肌肉、脂肪、免疫"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L5-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "壓力經促腎上腺皮質素釋放因子（CRF）—促腎上腺皮質素（ACTH）軸作用於腎上腺皮質的束狀帶，會使哪一種激素分泌增加？",
          "options": [
            {
              "id": "o0",
              "text": "糖皮素"
            },
            {
              "id": "o1",
              "text": "性激素"
            },
            {
              "id": "o2",
              "text": "醛固酮"
            },
            {
              "id": "o3",
              "text": "腎上腺素"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "壓力經促腎上腺皮質素釋放因子（CRF）—促腎上腺皮質素（ACTH）軸作用於束狀帶，使糖皮素（以皮質醇為主）分泌增加；醛固酮由絲球帶釋放，性激素以網狀帶為主，腎上腺素來自髓質。",
          "hint": "回想皮質三帶由外到內各自的主要產物。",
          "feedbackCorrect": "壓力經促腎上腺皮質素釋放因子（CRF）—促腎上腺皮質素（ACTH）軸作用於束狀帶，使糖皮素（以皮質醇為主）分泌增加；醛固酮由絲球帶釋放，性激素以網狀帶為主，腎上腺素來自髓質。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "adrenal-level-5-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "糖皮素對免疫功能的作用是？",
          "options": [
            {
              "id": "o0",
              "text": "抑制"
            },
            {
              "id": "o1",
              "text": "增強"
            },
            {
              "id": "o2",
              "text": "沒有影響"
            },
            {
              "id": "o3",
              "text": "只增強淋巴球增生"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "糖皮素抑制發炎介質、淋巴球增生與免疫功能；抗發炎不等於增強免疫。",
          "hint": "抗發炎和免疫增強是不同方向。",
          "feedbackCorrect": "糖皮素抑制發炎介質、淋巴球增生與免疫功能；抗發炎不等於增強免疫。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "adrenal-level-5-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L6",
      "title": "第六關：分泌過多或不足的對照",
      "summary": "糖皮素長期過量為庫辛氏症候群；原發皮質功能不足時促腎上腺皮質素（ACTH）升高；醛固酮過多造成低血鉀與代謝性鹼中毒。",
      "items": "糖皮素長期過量為庫辛氏症候群；原發皮質功能不足時促腎上腺皮質素（ACTH）升高；醛固酮過多造成低血鉀與代謝性鹼中毒。",
      "states": [
        {
          "id": "p1",
          "btnText": "糖皮素長期過量",
          "img": "figures/adrenal-06.svg",
          "ratio": "4 / 3",
          "caption": "庫辛氏症候群是糖皮素長期過量：皮膚薄、肌肉無力、傷口癒合差；月亮臉、水牛肩、軀幹肥胖，並有高血糖、高血壓、低血鉀與骨質流失。糖質新生使血糖升高，可誘發抗胰島素的糖尿病。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "糖皮素長期過量",
              "func": "庫辛氏症候群"
            },
            {
              "num": "2",
              "name": "軀幹與臉",
              "func": "脂肪重新分布"
            },
            {
              "num": "3",
              "name": "皮質功能不足",
              "func": "原發性"
            },
            {
              "num": "4",
              "name": "促腎上腺皮質素（ACTH）",
              "func": "前葉分泌"
            },
            {
              "num": "5",
              "name": "醛固酮過多",
              "func": "腎臟作用"
            },
            {
              "num": "6",
              "name": "腎臟",
              "func": "鈉、鉀、氫的處理"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L6-p1"
        },
        {
          "id": "p2",
          "btnText": "皮質功能不足",
          "img": "figures/adrenal-06.svg",
          "ratio": "4 / 3",
          "caption": "皮質萎縮或受破壞造成功能不足（愛迪生氏病）時，糖皮素分泌不足，經負回饋使促腎上腺皮質素（ACTH）升高；可見低血糖、疲倦、低血壓與皮膚色素沈積。",
          "highlightNums": [
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "糖皮素長期過量",
              "func": "庫辛氏症候群"
            },
            {
              "num": "2",
              "name": "軀幹與臉",
              "func": "脂肪重新分布"
            },
            {
              "num": "3",
              "name": "皮質功能不足",
              "func": "原發性"
            },
            {
              "num": "4",
              "name": "促腎上腺皮質素（ACTH）",
              "func": "前葉分泌"
            },
            {
              "num": "5",
              "name": "醛固酮過多",
              "func": "腎臟作用"
            },
            {
              "num": "6",
              "name": "腎臟",
              "func": "鈉、鉀、氫的處理"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L6-p2"
        },
        {
          "id": "p3",
          "btnText": "醛固酮過多",
          "img": "figures/adrenal-06.svg",
          "ratio": "4 / 3",
          "caption": "醛固酮過多使腎臟保鈉、排鉀與排氫增加：鈉水滯留、高血壓，並出現低血鉀與代謝性鹼中毒。排氫增加是鹼中毒方向。",
          "highlightNums": [
            "5",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "糖皮素長期過量",
              "func": "庫辛氏症候群"
            },
            {
              "num": "2",
              "name": "軀幹與臉",
              "func": "脂肪重新分布"
            },
            {
              "num": "3",
              "name": "皮質功能不足",
              "func": "原發性"
            },
            {
              "num": "4",
              "name": "促腎上腺皮質素（ACTH）",
              "func": "前葉分泌"
            },
            {
              "num": "5",
              "name": "醛固酮過多",
              "func": "腎臟作用"
            },
            {
              "num": "6",
              "name": "腎臟",
              "func": "鈉、鉀、氫的處理"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "adrenal-node-L6-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "庫辛氏症候群是哪一種激素長期過量所造成？",
          "options": [
            {
              "id": "o0",
              "text": "糖皮素"
            },
            {
              "id": "o1",
              "text": "醛固酮"
            },
            {
              "id": "o2",
              "text": "腎上腺素"
            },
            {
              "id": "o3",
              "text": "性激素"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "庫辛氏症候群為糖皮素長期過量所致。",
          "hint": "想想月亮臉、高血糖和哪個激素有關。",
          "feedbackCorrect": "庫辛氏症候群為糖皮素長期過量所致。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "adrenal-level-6-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "原發性醛固酮過多時，下列何者通常不會出現？",
          "options": [
            {
              "id": "o0",
              "text": "低血鈉"
            },
            {
              "id": "o1",
              "text": "高血壓"
            },
            {
              "id": "o2",
              "text": "低血鉀"
            },
            {
              "id": "o3",
              "text": "代謝性鹼中毒"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "醛固酮過多使腎臟保鈉、排鉀與排氫增加：鈉水滯留、高血壓，並出現低血鉀與代謝性鹼中毒。",
          "hint": "醛固酮讓腎臟保留哪一種離子？",
          "feedbackCorrect": "醛固酮過多使腎臟保鈉、排鉀與排氫增加：鈉水滯留、高血壓，並出現低血鉀與代謝性鹼中毒。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "adrenal-level-6-2",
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
    "finish": "皮質、髓質與調控路線都串起來了：糖皮素受下視丘與腦下垂體前葉的激素軸調控，髓質聽交感神經。"
  },
  "ending": {
    "prompt": "重點整理",
    "steps": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "腎上腺皮質最外層的絲球帶分泌哪一類激素？",
        "options": [
          {
            "id": "o0",
            "text": "礦皮素"
          },
          {
            "id": "o1",
            "text": "糖皮素"
          },
          {
            "id": "o2",
            "text": "性激素"
          },
          {
            "id": "o3",
            "text": "兒茶酚胺"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "絲球帶分泌礦皮素，束狀帶分泌糖皮素，網狀帶分泌性激素。",
        "hint": "",
        "feedbackCorrect": "絲球帶分泌礦皮素，束狀帶分泌糖皮素，網狀帶分泌性激素。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-ending-1",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "腎上腺髓質分泌量最多的是哪一種激素？",
        "options": [
          {
            "id": "o0",
            "text": "腎上腺素"
          },
          {
            "id": "o1",
            "text": "正腎上腺素"
          },
          {
            "id": "o2",
            "text": "皮質醇"
          },
          {
            "id": "o3",
            "text": "醛固酮"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "腎上腺素約占髓質分泌的80%。",
        "hint": "",
        "feedbackCorrect": "腎上腺素約占髓質分泌的80%。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-ending-2",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "促腎上腺皮質素（ACTH）由哪裡分泌？",
        "options": [
          {
            "id": "o0",
            "text": "腦下垂體前葉"
          },
          {
            "id": "o1",
            "text": "下視丘"
          },
          {
            "id": "o2",
            "text": "腎上腺皮質"
          },
          {
            "id": "o3",
            "text": "腎上腺髓質"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "促腎上腺皮質素釋放因子（CRF）由下視丘分泌，ACTH由腦下垂體前葉分泌。",
        "hint": "",
        "feedbackCorrect": "促腎上腺皮質素釋放因子（CRF）由下視丘分泌，ACTH由腦下垂體前葉分泌。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-ending-3",
        "quizNoFigure": true
      }
    ],
    "completeMessage": "皮質三帶、髓質與調控路線接起來了：糖皮素走下視丘—腦下垂體前葉軸，醛固酮另受腎素—血管收縮素系統調節，髓質靠交感神經。"
  },
  "truefalse": [
    {
      "id": "adrenal-tf-1",
      "statement": "腎上腺髓質是皮質最內層的一帶。",
      "answer": false,
      "feedback": "三帶都是皮質；髓質是另一個內分泌構造，不屬最內一帶。",
      "template": "choice",
      "mode": "single",
      "prompt": "腎上腺髓質是皮質最內層的一帶。",
      "feedbackWrong": "三帶都是皮質；髓質是另一個內分泌構造，不屬最內一帶。",
      "feedbackCorrect": "三帶都是皮質；髓質是另一個內分泌構造，不屬最內一帶。",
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
      "id": "adrenal-tf-2",
      "statement": "糖皮素能抗發炎，所以會增強免疫功能。",
      "answer": false,
      "feedback": "糖皮素抑制發炎，也抑制淋巴球增生與免疫功能；抗發炎不等於增強免疫。",
      "template": "choice",
      "mode": "single",
      "prompt": "糖皮素能抗發炎，所以會增強免疫功能。",
      "feedbackWrong": "糖皮素抑制發炎，也抑制淋巴球增生與免疫功能；抗發炎不等於增強免疫。",
      "feedbackCorrect": "糖皮素抑制發炎，也抑制淋巴球增生與免疫功能；抗發炎不等於增強免疫。",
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
      "id": "adrenal-tf-3",
      "statement": "直接刺激嗜鉻細胞的是交感節後纖維。",
      "answer": false,
      "feedback": "直接連到嗜鉻細胞的是交感節前纖維。",
      "template": "choice",
      "mode": "single",
      "prompt": "直接刺激嗜鉻細胞的是交感節後纖維。",
      "feedbackWrong": "直接連到嗜鉻細胞的是交感節前纖維。",
      "feedbackCorrect": "直接連到嗜鉻細胞的是交感節前纖維。",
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
        "prompt": "腎上腺位於何處？",
        "options": [
          {
            "id": "o0",
            "text": "腎的上方，腹膜後"
          },
          {
            "id": "o1",
            "text": "腎臟髓質內"
          },
          {
            "id": "o2",
            "text": "肝臟下方，腹膜內"
          },
          {
            "id": "o3",
            "text": "腎臟皮質內"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "腎上腺左右各一，位於腎上方，為腹膜後器官。",
        "hint": "",
        "feedbackCorrect": "腎上腺左右各一，位於腎上方，為腹膜後器官。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-foundation-q01",
        "quizNoFigure": true,
        "revisitLevel": "L2",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "腎上腺皮質中最寬的是哪一帶？",
        "options": [
          {
            "id": "o0",
            "text": "束狀帶"
          },
          {
            "id": "o1",
            "text": "絲球帶"
          },
          {
            "id": "o2",
            "text": "網狀帶"
          },
          {
            "id": "o3",
            "text": "髓質"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "束狀帶在中間且最寬。",
        "hint": "",
        "feedbackCorrect": "束狀帶在中間且最寬。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-foundation-q02",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "嗜鉻細胞與哪一種細胞同源？",
        "options": [
          {
            "id": "o0",
            "text": "交感節後神經元"
          },
          {
            "id": "o1",
            "text": "絲球帶細胞"
          },
          {
            "id": "o2",
            "text": "束狀帶細胞"
          },
          {
            "id": "o3",
            "text": "網狀帶細胞"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "嗜鉻細胞與交感節後神經元同源。",
        "hint": "",
        "feedbackCorrect": "嗜鉻細胞與交感節後神經元同源。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-foundation-q03",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "兒茶酚胺對呼吸道的作用是？",
        "options": [
          {
            "id": "o0",
            "text": "擴張"
          },
          {
            "id": "o1",
            "text": "收縮"
          },
          {
            "id": "o2",
            "text": "分泌黏液增加"
          },
          {
            "id": "o3",
            "text": "沒有作用"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "兒茶酚胺擴張呼吸道、減慢胃排空。",
        "hint": "",
        "feedbackCorrect": "兒茶酚胺擴張呼吸道、減慢胃排空。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-foundation-q04",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "促腎上腺皮質素釋放因子（CRF）由哪裡分泌？",
        "options": [
          {
            "id": "o0",
            "text": "下視丘"
          },
          {
            "id": "o1",
            "text": "腦下垂體前葉"
          },
          {
            "id": "o2",
            "text": "腎上腺皮質"
          },
          {
            "id": "o3",
            "text": "腎上腺髓質"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "CRF由下視丘分泌，促腎上腺皮質素（ACTH）由前葉分泌。",
        "hint": "",
        "feedbackCorrect": "CRF由下視丘分泌，促腎上腺皮質素（ACTH）由前葉分泌。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-foundation-q05",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "庫辛氏症候群常見的血鉀變化是？",
        "options": [
          {
            "id": "o0",
            "text": "低血鉀"
          },
          {
            "id": "o1",
            "text": "高血鉀"
          },
          {
            "id": "o2",
            "text": "血鉀不變"
          },
          {
            "id": "o3",
            "text": "先高後低"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "庫辛氏症候群可見高血糖、高血壓、低血鉀及骨質流失。",
        "hint": "",
        "feedbackCorrect": "庫辛氏症候群可見高血糖、高血壓、低血鉀及骨質流失。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-foundation-q06",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 45
      }
    ],
    "case": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "病理報告指出病人皮質「中間且最寬」的一帶增生。這一帶是圖中哪一個編號？",
        "options": [
          {
            "id": "o0",
            "text": "4"
          },
          {
            "id": "o1",
            "text": "3"
          },
          {
            "id": "o2",
            "text": "5"
          },
          {
            "id": "o3",
            "text": "2"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "皮質中間且最寬的是束狀帶（4），分泌糖皮素。",
        "hint": "",
        "feedbackCorrect": "皮質中間且最寬的是束狀帶（4），分泌糖皮素。",
        "bankEligible": false,
        "quizImgState": null,
        "id": "adrenal-case-q01",
        "quizFigure": {
          "img": "figures/adrenal-02.svg",
          "ratio": "4 / 3",
          "legendMode": "none"
        },
        "revisitLevel": "L3",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "小明晚上走夜路突然被嚇到，心跳加快。這時腎上腺髓質分泌增加是因為？",
        "options": [
          {
            "id": "o0",
            "text": "交感節前纖維直接刺激嗜鉻細胞"
          },
          {
            "id": "o1",
            "text": "促腎上腺皮質素（ACTH）刺激髓質"
          },
          {
            "id": "o2",
            "text": "促腎上腺皮質素釋放因子（CRF）直接刺激髓質"
          },
          {
            "id": "o3",
            "text": "糖皮素刺激髓質"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "壓力時交感節前纖維直接刺激嗜鉻細胞，釋放腎上腺素與正腎上腺素進血液。",
        "hint": "",
        "feedbackCorrect": "壓力時交感節前纖維直接刺激嗜鉻細胞，釋放腎上腺素與正腎上腺素進血液。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-case-q02",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "學生期末考前長期壓力大，糖皮素分泌增加。這對血糖的影響最可能是？",
        "options": [
          {
            "id": "o0",
            "text": "升高"
          },
          {
            "id": "o1",
            "text": "下降"
          },
          {
            "id": "o2",
            "text": "不變"
          },
          {
            "id": "o3",
            "text": "先降後升"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "糖皮素促蛋白異化、肝糖質新生與脂解，使血糖升高。",
        "hint": "",
        "feedbackCorrect": "糖皮素促蛋白異化、肝糖質新生與脂解，使血糖升高。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-case-q03",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "病人有月亮臉、水牛肩、軀幹肥胖但四肢細瘦，並有高血糖。最可能是哪一種激素長期過量？",
        "options": [
          {
            "id": "o0",
            "text": "糖皮素"
          },
          {
            "id": "o1",
            "text": "醛固酮"
          },
          {
            "id": "o2",
            "text": "腎上腺素"
          },
          {
            "id": "o3",
            "text": "性激素"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "糖皮素長期過量造成脂肪重新分布與高血糖，是庫辛氏症候群的表現。",
        "hint": "",
        "feedbackCorrect": "糖皮素長期過量造成脂肪重新分布與高血糖，是庫辛氏症候群的表現。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-case-q04",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "病人高血壓、肌肉無力、低血鉀，血液偏鹼。下列哪一種激素過多最符合？",
        "options": [
          {
            "id": "o0",
            "text": "醛固酮"
          },
          {
            "id": "o1",
            "text": "糖皮素"
          },
          {
            "id": "o2",
            "text": "腎上腺素"
          },
          {
            "id": "o3",
            "text": "促腎上腺皮質素（ACTH）"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "醛固酮過多使腎臟保鈉、排鉀、排氫，可見高血壓、低血鉀、肌肉無力及代謝性鹼中毒。",
        "hint": "",
        "feedbackCorrect": "醛固酮過多使腎臟保鈉、排鉀、排氫，可見高血壓、低血鉀、肌肉無力及代謝性鹼中毒。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "adrenal-case-q05",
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
      "adrenal-node-L1-text",
      "adrenal-node-L2-p1",
      "adrenal-node-L2-p2",
      "adrenal-node-L2-p3",
      "adrenal-node-L3-p1",
      "adrenal-node-L3-p2",
      "adrenal-node-L3-p3",
      "adrenal-node-L3-p4",
      "adrenal-node-L4-p1",
      "adrenal-node-L4-p2",
      "adrenal-node-L4-p3",
      "adrenal-node-L4-p4",
      "adrenal-node-L4-p5",
      "adrenal-node-L4-p6",
      "adrenal-node-L5-p1",
      "adrenal-node-L5-p2",
      "adrenal-node-L5-p3",
      "adrenal-node-L6-p1",
      "adrenal-node-L6-p2",
      "adrenal-node-L6-p3"
    ],
    "questionIds": {
      "levels": {
        "L1": [
          "adrenal-level-1-1",
          "adrenal-level-1-2",
          "adrenal-level-1-3"
        ],
        "L2": [
          "adrenal-level-2-1",
          "adrenal-level-2-2"
        ],
        "L3": [
          "adrenal-level-3-1",
          "adrenal-level-3-2",
          "adrenal-level-3-3"
        ],
        "L4": [
          "adrenal-level-4-1",
          "adrenal-level-4-2",
          "adrenal-level-4-3",
          "adrenal-level-4-4"
        ],
        "L5": [
          "adrenal-level-5-1",
          "adrenal-level-5-2"
        ],
        "L6": [
          "adrenal-level-6-1",
          "adrenal-level-6-2"
        ]
      },
      "ending": [
        "adrenal-ending-1",
        "adrenal-ending-2",
        "adrenal-ending-3"
      ],
      "truefalse": [
        "adrenal-tf-1",
        "adrenal-tf-2",
        "adrenal-tf-3"
      ],
      "foundation": [
        "adrenal-foundation-q01",
        "adrenal-foundation-q02",
        "adrenal-foundation-q03",
        "adrenal-foundation-q04",
        "adrenal-foundation-q05",
        "adrenal-foundation-q06"
      ],
      "case": [
        "adrenal-case-q01",
        "adrenal-case-q02",
        "adrenal-case-q03",
        "adrenal-case-q04",
        "adrenal-case-q05"
      ]
    },
    "nodeTotal": 20,
    "questionTotal": 33
  }
};
