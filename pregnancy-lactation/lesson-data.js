window.MaterialShellContent = {
  "title": "受精、懷孕、分娩與泌乳",
  "slug": "pregnancy-lactation",
  "activityId": "repro-pregnancy-lactation-v1",
  "materialVersion": "pregnancy-lactation-ag1",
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
    "prompt": "先複習合子、受精與著床的區別和正回饋，再看受精怎麼發生、著床後人類絨毛膜促性腺激素（hCG）怎麼維持黃體、胎盤怎麼接手，接著是分娩的正回饋，最後是泌乳與射乳。"
  },
  "levels": [
    {
      "id": "L1",
      "title": "基礎背景：合子、地點與正回饋",
      "summary": "先分清受精與著床、單套配子與雙套合子，複習黃體的角色與正回饋。",
      "items": "先分清受精與著床、單套配子與雙套合子，複習黃體的角色與正回饋。",
      "noFigure": true,
      "body": "① 單套的精子與卵結合後，形成雙套的合子，和受精前的配子不同。\n② 受精通常在輸卵管壺腹，著床在子宮內膜；兩者是前後不同的事件。\n③ 排卵後的黃體分泌黃體激素與動情激素，維持適合懷孕的子宮內膜；黃體退化後兩者下降，月經來潮。\n④ 回饋有兩種：負回饋會減弱原刺激，正回饋會加強原刺激；分娩就是正回饋的例子。",
      "nodeId": "pregnancy-lactation-node-L1-text",
      "states": [],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "精子、卵與合子的套數依序為何？",
          "options": [
            {
              "id": "o0",
              "text": "單套、單套、雙套"
            },
            {
              "id": "o1",
              "text": "雙套、雙套、單套"
            },
            {
              "id": "o2",
              "text": "單套、雙套、雙套"
            },
            {
              "id": "o3",
              "text": "雙套、單套、單套"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "單套的精子與卵結合後，形成雙套的合子。",
          "hint": "",
          "feedbackCorrect": "單套的精子與卵結合後，形成雙套的合子。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-1-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "受精與著床通常分別發生在哪裡？",
          "options": [
            {
              "id": "o0",
              "text": "輸卵管壺腹；子宮內膜"
            },
            {
              "id": "o1",
              "text": "子宮內膜；輸卵管壺腹"
            },
            {
              "id": "o2",
              "text": "輸卵管壺腹；輸卵管壺腹"
            },
            {
              "id": "o3",
              "text": "子宮內膜；子宮內膜"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "受精在輸卵管壺腹，著床在子宮內膜。",
          "hint": "",
          "feedbackCorrect": "受精在輸卵管壺腹，著床在子宮內膜。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-1-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "反應會加強原本刺激的回饋叫什麼？",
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
              "text": "黃體退化"
            },
            {
              "id": "o3",
              "text": "著床"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "正回饋為反應加強原刺激，分娩是例子。",
          "hint": "",
          "feedbackCorrect": "正回饋為反應加強原刺激，分娩是例子。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-1-3",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L2",
      "title": "受精",
      "summary": "受精通常在輸卵管壺腹；尖體酶幫精子穿過卵外層，卵因而完成減數分裂II，皮質小泡使透明層硬化，防止其他精子進入。",
      "items": "受精通常在輸卵管壺腹；尖體酶幫精子穿過卵外層，卵因而完成減數分裂II，皮質小泡使透明層硬化，防止其他精子進入。",
      "states": [
        {
          "id": "p1",
          "btnText": "在哪裡受精",
          "img": "figures/pregnancy-lactation-journey.svg",
          "ratio": "4 / 3",
          "caption": "受精是精子與卵的細胞核融合形成合子的過程，通常在輸卵管壺腹。",
          "highlightNums": [
            "1",
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "卵巢",
              "func": "排出次級卵母細胞"
            },
            {
              "num": "2",
              "name": "輸卵管壺腹",
              "func": "受精處"
            },
            {
              "num": "3",
              "name": "合子",
              "func": "雙套"
            },
            {
              "num": "4",
              "name": "囊胚",
              "func": "移向子宮"
            },
            {
              "num": "5",
              "name": "子宮內膜",
              "func": "著床處"
            },
            {
              "num": "6",
              "name": "滋養層",
              "func": "分泌人類絨毛膜促性腺激素（hCG）"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L2-p1"
        },
        {
          "id": "p2",
          "btnText": "穿過外層",
          "img": "figures/pregnancy-lactation-fert.svg",
          "ratio": "4 / 3",
          "caption": "精子的尖體酶協助穿過卵的外層。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "尖體",
              "func": "含尖體酶"
            },
            {
              "num": "2",
              "name": "透明層",
              "func": "受精後硬化"
            },
            {
              "num": "3",
              "name": "卵膜",
              "func": "精子接觸處"
            },
            {
              "num": "4",
              "name": "皮質小泡",
              "func": "防多精入卵"
            },
            {
              "num": "5",
              "name": "次級卵母細胞",
              "func": "完成分裂II"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L2-p2"
        },
        {
          "id": "p3",
          "btnText": "擋住其他精子",
          "img": "figures/pregnancy-lactation-fert.svg",
          "ratio": "4 / 3",
          "caption": "精子接觸卵膜後，卵完成減數分裂II；皮質小泡使透明層硬化，防止其他精子再進入。",
          "highlightNums": [
            "3",
            "4",
            "5",
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "尖體",
              "func": "含尖體酶"
            },
            {
              "num": "2",
              "name": "透明層",
              "func": "受精後硬化"
            },
            {
              "num": "3",
              "name": "卵膜",
              "func": "精子接觸處"
            },
            {
              "num": "4",
              "name": "皮質小泡",
              "func": "防多精入卵"
            },
            {
              "num": "5",
              "name": "次級卵母細胞",
              "func": "完成分裂II"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L2-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "受精通常發生在哪裡？",
          "options": [
            {
              "id": "o0",
              "text": "輸卵管壺腹"
            },
            {
              "id": "o1",
              "text": "子宮內膜"
            },
            {
              "id": "o2",
              "text": "卵巢表面"
            },
            {
              "id": "o3",
              "text": "囊胚內"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "受精通常在輸卵管壺腹，著床才在子宮內膜。",
          "hint": "",
          "feedbackCorrect": "受精通常在輸卵管壺腹，著床才在子宮內膜。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-2-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "受精後防止其他精子再進入的機制是？",
          "options": [
            {
              "id": "o0",
              "text": "皮質小泡使透明層硬化"
            },
            {
              "id": "o1",
              "text": "尖體酶分解卵膜"
            },
            {
              "id": "o2",
              "text": "滋養層包住卵"
            },
            {
              "id": "o3",
              "text": "合子立即著床"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "皮質小泡使透明層硬化，防止其他精子再進入。",
          "hint": "",
          "feedbackCorrect": "皮質小泡使透明層硬化，防止其他精子再進入。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-2-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "圖中哪一個編號是受精後會硬化的透明層？",
          "options": [
            {
              "id": "o0",
              "text": "2"
            },
            {
              "id": "o1",
              "text": "3"
            },
            {
              "id": "o2",
              "text": "4"
            },
            {
              "id": "o3",
              "text": "1"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "透明層（2）包在卵外；皮質小泡（4）在卵膜（3）下方。",
          "hint": "它是包在卵外面的一層。",
          "feedbackCorrect": "透明層（2）包在卵外；皮質小泡（4）在卵膜（3）下方。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-2-3",
          "quizFigure": {
            "img": "figures/pregnancy-lactation-fert-quiz.svg",
            "ratio": "4 / 3",
            "legendMode": "none"
          }
        }
      ]
    },
    {
      "id": "L3",
      "title": "著床與人類絨毛膜促性腺激素",
      "summary": "囊胚附著並侵入子宮內膜；滋養層開始分泌人類絨毛膜促性腺激素（hCG），維持黃體、防止月經；hCG結構與黃體生成素（LH）相近，受孕約14天可在尿中測得。",
      "items": "囊胚附著並侵入子宮內膜；滋養層開始分泌人類絨毛膜促性腺激素（hCG），維持黃體、防止月經；hCG結構與黃體生成素（LH）相近，受孕約14天可在尿中測得。",
      "states": [
        {
          "id": "p1",
          "btnText": "著床",
          "img": "figures/pregnancy-lactation-journey.svg",
          "ratio": "4 / 3",
          "caption": "著床是囊胚附著並侵入子宮內膜的過程；滋養層分泌蛋白水解酶並進行吞噬，取得營養、侵入較深的內膜，之後與母體內膜共同參與胎盤形成。",
          "highlightNums": [
            "4",
            "5",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "卵巢",
              "func": "排出次級卵母細胞"
            },
            {
              "num": "2",
              "name": "輸卵管壺腹",
              "func": "受精處"
            },
            {
              "num": "3",
              "name": "合子",
              "func": "雙套"
            },
            {
              "num": "4",
              "name": "囊胚",
              "func": "移向子宮"
            },
            {
              "num": "5",
              "name": "子宮內膜",
              "func": "著床處"
            },
            {
              "num": "6",
              "name": "滋養層",
              "func": "分泌人類絨毛膜促性腺激素（hCG）"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L3-p1"
        },
        {
          "id": "p2",
          "btnText": "滋養層的分泌",
          "img": "figures/pregnancy-lactation-placenta.svg",
          "ratio": "4 / 3",
          "caption": "人類絨毛膜促性腺激素（hCG）由著床胚胎的滋養層細胞分泌，不是母體腦下垂體前葉分泌。",
          "highlightNums": [
            "1"
          ],
          "legends": [
            {
              "num": "1",
              "name": "人類絨毛膜促性腺激素（hCG）",
              "func": "滋養層分泌"
            },
            {
              "num": "2",
              "name": "黃體",
              "func": "早期由人類絨毛膜促性腺激素（hCG）維持"
            },
            {
              "num": "3",
              "name": "胎盤",
              "func": "約6週後取代黃體"
            },
            {
              "num": "4",
              "name": "黃體激素",
              "func": "維持內膜"
            },
            {
              "num": "5",
              "name": "雌三醇（E3）",
              "func": "懷孕末期為主"
            },
            {
              "num": "6",
              "name": "人類絨毛膜促體乳激素（hCS、人類胎盤泌乳素hPL）",
              "func": "逐漸增加"
            },
            {
              "num": "7",
              "name": "胎兒腎上腺",
              "func": "提供去氫異男性酮（DHEA）"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L3-p2"
        },
        {
          "id": "p3",
          "btnText": "維持黃體",
          "img": "figures/pregnancy-lactation-placenta.svg",
          "ratio": "4 / 3",
          "caption": "人類絨毛膜促性腺激素（hCG）\n→ 維持黃體\n→ 黃體持續分泌動情激素與黃體激素\n→ 防止月經發生",
          "highlightNums": [
            "1",
            "2",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "人類絨毛膜促性腺激素（hCG）",
              "func": "滋養層分泌"
            },
            {
              "num": "2",
              "name": "黃體",
              "func": "早期由人類絨毛膜促性腺激素（hCG）維持"
            },
            {
              "num": "3",
              "name": "胎盤",
              "func": "約6週後取代黃體"
            },
            {
              "num": "4",
              "name": "黃體激素",
              "func": "維持內膜"
            },
            {
              "num": "5",
              "name": "雌三醇（E3）",
              "func": "懷孕末期為主"
            },
            {
              "num": "6",
              "name": "人類絨毛膜促體乳激素（hCS、人類胎盤泌乳素hPL）",
              "func": "逐漸增加"
            },
            {
              "num": "7",
              "name": "胎兒腎上腺",
              "func": "提供去氫異男性酮（DHEA）"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L3-p3"
        },
        {
          "id": "p4",
          "btnText": "結構與作用",
          "img": "figures/pregnancy-lactation-placenta.svg",
          "ratio": "4 / 3",
          "caption": "人類絨毛膜促性腺激素（hCG）是含α、β次單位的醣蛋白，結構與黃體生成素（LH）相近，所以能維持黃體；也像甲狀腺刺激素（TSH），高峰時可增加母體甲狀腺活性。",
          "highlightNums": [
            "1"
          ],
          "legends": [
            {
              "num": "1",
              "name": "人類絨毛膜促性腺激素（hCG）",
              "func": "滋養層分泌"
            },
            {
              "num": "2",
              "name": "黃體",
              "func": "早期由人類絨毛膜促性腺激素（hCG）維持"
            },
            {
              "num": "3",
              "name": "胎盤",
              "func": "約6週後取代黃體"
            },
            {
              "num": "4",
              "name": "黃體激素",
              "func": "維持內膜"
            },
            {
              "num": "5",
              "name": "雌三醇（E3）",
              "func": "懷孕末期為主"
            },
            {
              "num": "6",
              "name": "人類絨毛膜促體乳激素（hCS、人類胎盤泌乳素hPL）",
              "func": "逐漸增加"
            },
            {
              "num": "7",
              "name": "胎兒腎上腺",
              "func": "提供去氫異男性酮（DHEA）"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L3-p4"
        },
        {
          "id": "p5",
          "btnText": "驗孕",
          "img": "figures/pregnancy-lactation-placenta.svg",
          "ratio": "4 / 3",
          "caption": "懷孕早期可在尿中測得人類絨毛膜促性腺激素（hCG）：受孕約14日可測，9–12週達高峰。hCG升高是妊娠嘔吐的主要原因。",
          "highlightNums": [
            "1"
          ],
          "legends": [
            {
              "num": "1",
              "name": "人類絨毛膜促性腺激素（hCG）",
              "func": "滋養層分泌"
            },
            {
              "num": "2",
              "name": "黃體",
              "func": "早期由人類絨毛膜促性腺激素（hCG）維持"
            },
            {
              "num": "3",
              "name": "胎盤",
              "func": "約6週後取代黃體"
            },
            {
              "num": "4",
              "name": "黃體激素",
              "func": "維持內膜"
            },
            {
              "num": "5",
              "name": "雌三醇（E3）",
              "func": "懷孕末期為主"
            },
            {
              "num": "6",
              "name": "人類絨毛膜促體乳激素（hCS、人類胎盤泌乳素hPL）",
              "func": "逐漸增加"
            },
            {
              "num": "7",
              "name": "胎兒腎上腺",
              "func": "提供去氫異男性酮（DHEA）"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L3-p5"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "人類絨毛膜促性腺激素（hCG）從什麼時候開始分泌？",
          "options": [
            {
              "id": "o0",
              "text": "胚胎滋養層著床於子宮時"
            },
            {
              "id": "o1",
              "text": "受精卵第一次分裂時"
            },
            {
              "id": "o2",
              "text": "排卵時"
            },
            {
              "id": "o3",
              "text": "胎盤完全形成之後"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "著床後滋養層可開始分泌hCG。",
          "hint": "",
          "feedbackCorrect": "著床後滋養層可開始分泌hCG。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-3-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "人類絨毛膜促性腺激素（hCG）的化學組成與生理作用，和下列哪一種激素最相似？",
          "options": [
            {
              "id": "o0",
              "text": "黃體生成素（LH）"
            },
            {
              "id": "o1",
              "text": "黃體激素"
            },
            {
              "id": "o2",
              "text": "動情激素"
            },
            {
              "id": "o3",
              "text": "蛋白水解酶"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "hCG為含α、β次單位的醣蛋白，結構與黃體生成素（LH）相近，可維持黃體。",
          "hint": "",
          "feedbackCorrect": "hCG為含α、β次單位的醣蛋白，結構與黃體生成素（LH）相近，可維持黃體。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-3-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "懷孕早期人類絨毛膜促性腺激素（hCG）的主要作用是什麼？",
          "options": [
            {
              "id": "o0",
              "text": "維持黃體，防止月經發生"
            },
            {
              "id": "o1",
              "text": "刺激排卵"
            },
            {
              "id": "o2",
              "text": "使透明層硬化"
            },
            {
              "id": "o3",
              "text": "協助精子穿過卵外層"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "hCG維持黃體，使其持續分泌動情及黃體激素、防止月經發生。",
          "hint": "",
          "feedbackCorrect": "hCG維持黃體，使其持續分泌動情及黃體激素、防止月經發生。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-3-3",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L4",
      "title": "胎盤接手",
      "summary": "約6週後胎盤可取代黃體；懷孕末期胎盤動情激素以雌三醇為主，需胎兒腎上腺提供前驅物；人類絨毛膜促體乳激素（hCS、人類胎盤泌乳素hPL）逐漸增加並降低母體葡萄糖利用。",
      "items": "約6週後胎盤可取代黃體；懷孕末期胎盤動情激素以雌三醇為主，需胎兒腎上腺提供前驅物；人類絨毛膜促體乳激素（hCS、人類胎盤泌乳素hPL）逐漸增加並降低母體葡萄糖利用。",
      "states": [
        {
          "id": "p1",
          "btnText": "胎盤取代黃體",
          "img": "figures/pregnancy-lactation-placenta.svg",
          "ratio": "4 / 3",
          "caption": "早期由人類絨毛膜促性腺激素（hCG）維持黃體；之後胎盤接續提供動情激素與黃體激素。懷孕約6週後胎盤可取代黃體，8週後黃體開始退化。",
          "highlightNums": [
            "2",
            "3",
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "人類絨毛膜促性腺激素（hCG）",
              "func": "滋養層分泌"
            },
            {
              "num": "2",
              "name": "黃體",
              "func": "早期由人類絨毛膜促性腺激素（hCG）維持"
            },
            {
              "num": "3",
              "name": "胎盤",
              "func": "約6週後取代黃體"
            },
            {
              "num": "4",
              "name": "黃體激素",
              "func": "維持內膜"
            },
            {
              "num": "5",
              "name": "雌三醇（E3）",
              "func": "懷孕末期為主"
            },
            {
              "num": "6",
              "name": "人類絨毛膜促體乳激素（hCS、人類胎盤泌乳素hPL）",
              "func": "逐漸增加"
            },
            {
              "num": "7",
              "name": "胎兒腎上腺",
              "func": "提供去氫異男性酮（DHEA）"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L4-p1"
        },
        {
          "id": "p2",
          "btnText": "雌三醇（E3）",
          "img": "figures/pregnancy-lactation-placenta.svg",
          "ratio": "4 / 3",
          "caption": "動情激素包含動情醇（E1）、動情二醇（E2）、雌三醇（E3），以E2作用最強；懷孕末期胎盤以E3為主，增加約30倍。\n胎兒腎上腺提供去氫異男性酮（DHEA）前驅物\n→ 胎盤再合成E3（母胎協作）\n→ 母體尿中E3可反映胎兒與胎盤功能",
          "highlightNums": [
            "5",
            "7"
          ],
          "legends": [
            {
              "num": "1",
              "name": "人類絨毛膜促性腺激素（hCG）",
              "func": "滋養層分泌"
            },
            {
              "num": "2",
              "name": "黃體",
              "func": "早期由人類絨毛膜促性腺激素（hCG）維持"
            },
            {
              "num": "3",
              "name": "胎盤",
              "func": "約6週後取代黃體"
            },
            {
              "num": "4",
              "name": "黃體激素",
              "func": "維持內膜"
            },
            {
              "num": "5",
              "name": "雌三醇（E3）",
              "func": "懷孕末期為主"
            },
            {
              "num": "6",
              "name": "人類絨毛膜促體乳激素（hCS、人類胎盤泌乳素hPL）",
              "func": "逐漸增加"
            },
            {
              "num": "7",
              "name": "胎兒腎上腺",
              "func": "提供去氫異男性酮（DHEA）"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L4-p2"
        },
        {
          "id": "p3",
          "btnText": "胎盤泌乳素",
          "img": "figures/pregnancy-lactation-placenta.svg",
          "ratio": "4 / 3",
          "caption": "人類絨毛膜促體乳激素（hCS）又稱人類胎盤泌乳素（hPL），由合體細胞滋養層分泌，具生長激素與泌乳激素相關作用；懷孕中逐漸增加。",
          "highlightNums": [
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "人類絨毛膜促性腺激素（hCG）",
              "func": "滋養層分泌"
            },
            {
              "num": "2",
              "name": "黃體",
              "func": "早期由人類絨毛膜促性腺激素（hCG）維持"
            },
            {
              "num": "3",
              "name": "胎盤",
              "func": "約6週後取代黃體"
            },
            {
              "num": "4",
              "name": "黃體激素",
              "func": "維持內膜"
            },
            {
              "num": "5",
              "name": "雌三醇（E3）",
              "func": "懷孕末期為主"
            },
            {
              "num": "6",
              "name": "人類絨毛膜促體乳激素（hCS、人類胎盤泌乳素hPL）",
              "func": "逐漸增加"
            },
            {
              "num": "7",
              "name": "胎兒腎上腺",
              "func": "提供去氫異男性酮（DHEA）"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L4-p3"
        },
        {
          "id": "p4",
          "btnText": "母體血糖的調配",
          "img": "figures/pregnancy-lactation-placenta.svg",
          "ratio": "4 / 3",
          "caption": "人類胎盤泌乳素（hPL）促乳房發育、蛋白同化及胎兒生長，並降低母體的葡萄糖利用、增加脂肪酸分解，調配母體能源給胎兒。",
          "highlightNums": [
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "人類絨毛膜促性腺激素（hCG）",
              "func": "滋養層分泌"
            },
            {
              "num": "2",
              "name": "黃體",
              "func": "早期由人類絨毛膜促性腺激素（hCG）維持"
            },
            {
              "num": "3",
              "name": "胎盤",
              "func": "約6週後取代黃體"
            },
            {
              "num": "4",
              "name": "黃體激素",
              "func": "維持內膜"
            },
            {
              "num": "5",
              "name": "雌三醇（E3）",
              "func": "懷孕末期為主"
            },
            {
              "num": "6",
              "name": "人類絨毛膜促體乳激素（hCS、人類胎盤泌乳素hPL）",
              "func": "逐漸增加"
            },
            {
              "num": "7",
              "name": "胎兒腎上腺",
              "func": "提供去氫異男性酮（DHEA）"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L4-p4"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "胚胎發育時期，分泌維持懷孕與胚胎生長所需激素的主要構造是？",
          "options": [
            {
              "id": "o0",
              "text": "胎盤"
            },
            {
              "id": "o1",
              "text": "透明層"
            },
            {
              "id": "o2",
              "text": "皮質小泡"
            },
            {
              "id": "o3",
              "text": "輸卵管壺腹"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "懷孕期胎盤接續提供動情及黃體激素，約6週後可取代黃體。",
          "hint": "",
          "feedbackCorrect": "懷孕期胎盤接續提供動情及黃體激素，約6週後可取代黃體。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-4-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "懷孕末期胎盤分泌的動情激素以哪一種為主？",
          "options": [
            {
              "id": "o0",
              "text": "雌三醇（E3）"
            },
            {
              "id": "o1",
              "text": "動情二醇（E2）"
            },
            {
              "id": "o2",
              "text": "動情醇（E1）"
            },
            {
              "id": "o3",
              "text": "黃體激素"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "懷孕末期胎盤動情激素以雌三醇（E3）為主（非動情二醇E2），需胎兒腎上腺提供前驅物。",
          "hint": "",
          "feedbackCorrect": "懷孕末期胎盤動情激素以雌三醇（E3）為主（非動情二醇E2），需胎兒腎上腺提供前驅物。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-4-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "人類胎盤泌乳素（hPL）對母體葡萄糖利用的影響是？",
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
              "text": "沒有影響"
            },
            {
              "id": "o3",
              "text": "先增加後降低"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "hPL降低母體葡萄糖利用、增加脂肪酸分解，把能源調配給胎兒。",
          "hint": "它要把葡萄糖留給誰？",
          "feedbackCorrect": "hPL降低母體葡萄糖利用、增加脂肪酸分解，把能源調配給胎兒。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-4-3",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L5",
      "title": "分娩：正回饋",
      "summary": "子宮牽張與收縮促催產素增加，催產素再加強子宮收縮，構成正回饋；懷孕晚期催產素接受器大增。",
      "items": "子宮牽張與收縮促催產素增加，催產素再加強子宮收縮，構成正回饋；懷孕晚期催產素接受器大增。",
      "states": [
        {
          "id": "p1",
          "btnText": "從牽張開始",
          "img": "figures/pregnancy-lactation-labor.svg",
          "ratio": "4 / 3",
          "caption": "子宮牽張與收縮\n→ 下視丘製造、腦下垂體後葉釋放催產素\n→ 催產素增加",
          "highlightNums": [
            "1",
            "2",
            "6",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "子宮牽張",
              "func": "起點"
            },
            {
              "num": "2",
              "name": "下視丘",
              "func": "製造催產素"
            },
            {
              "num": "3",
              "name": "催產素",
              "func": "經血液到子宮"
            },
            {
              "num": "4",
              "name": "子宮平滑肌收縮",
              "func": "加強"
            },
            {
              "num": "5",
              "name": "催產素接受器",
              "func": "懷孕晚期大增"
            },
            {
              "num": "6",
              "name": "腦下垂體後葉",
              "func": "釋放催產素"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L5-p1"
        },
        {
          "id": "p2",
          "btnText": "越推越強",
          "img": "figures/pregnancy-lactation-labor.svg",
          "ratio": "4 / 3",
          "caption": "催產素直接作用在子宮平滑肌\n→ 子宮收縮加強\n→ 收縮又再促進催產素\n→ 持續加強直到胎兒出生\n這是正回饋，不是負回饋。",
          "highlightNums": [
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "子宮牽張",
              "func": "起點"
            },
            {
              "num": "2",
              "name": "下視丘",
              "func": "製造催產素"
            },
            {
              "num": "3",
              "name": "催產素",
              "func": "經血液到子宮"
            },
            {
              "num": "4",
              "name": "子宮平滑肌收縮",
              "func": "加強"
            },
            {
              "num": "5",
              "name": "催產素接受器",
              "func": "懷孕晚期大增"
            },
            {
              "num": "6",
              "name": "腦下垂體後葉",
              "func": "釋放催產素"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L5-p2"
        },
        {
          "id": "p3",
          "btnText": "接受器變多",
          "img": "figures/pregnancy-lactation-labor.svg",
          "ratio": "4 / 3",
          "caption": "懷孕晚期子宮的催產素接受器增加，有助於分娩時的反應，這是接受器數量的變化。分娩時子宮收縮也會促進催產素分泌。接受器數量與催產素分泌量要分開記。",
          "highlightNums": [
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "子宮牽張",
              "func": "起點"
            },
            {
              "num": "2",
              "name": "下視丘",
              "func": "製造催產素"
            },
            {
              "num": "3",
              "name": "催產素",
              "func": "經血液到子宮"
            },
            {
              "num": "4",
              "name": "子宮平滑肌收縮",
              "func": "加強"
            },
            {
              "num": "5",
              "name": "催產素接受器",
              "func": "懷孕晚期大增"
            },
            {
              "num": "6",
              "name": "腦下垂體後葉",
              "func": "釋放催產素"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L5-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "分娩時催產素與子宮收縮的關係，屬於哪一種回饋？",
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
              "text": "黃體退化"
            },
            {
              "id": "o3",
              "text": "沒有回饋"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "子宮收縮促催產素增加，催產素再加強收縮，構成正回饋。",
          "hint": "",
          "feedbackCorrect": "子宮收縮促催產素增加，催產素再加強收縮，構成正回饋。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-5-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "懷孕晚期，子宮的催產素接受器有什麼變化？",
          "options": [
            {
              "id": "o0",
              "text": "大增"
            },
            {
              "id": "o1",
              "text": "消失"
            },
            {
              "id": "o2",
              "text": "減少一半"
            },
            {
              "id": "o3",
              "text": "不變"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "催產素接受器在懷孕晚期大增。",
          "hint": "",
          "feedbackCorrect": "催產素接受器在懷孕晚期大增。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-5-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L6",
      "title": "第六關：泌乳與射乳",
      "summary": "孕期高動情與黃體激素抑制泌乳激素（PRL）造乳；胎盤娩出後兩者下降，PRL作用顯現；吸吮減少多巴胺抑制而促造乳，並引起催產素射乳。",
      "items": "孕期高動情與黃體激素抑制泌乳激素（PRL）造乳；胎盤娩出後兩者下降，PRL作用顯現；吸吮減少多巴胺抑制而促造乳，並引起催產素射乳。",
      "states": [
        {
          "id": "p1",
          "btnText": "懷孕時不製乳",
          "img": "figures/pregnancy-lactation-breast.svg",
          "ratio": "4 / 3",
          "caption": "泌乳需要腦下垂體前葉的泌乳激素（PRL）。從懷孕第5週起PRL穩定增加，生產前可達未懷孕時的10倍左右；但動情激素與黃體激素濃度高，抑制PRL的造乳作用。",
          "highlightNums": [
            "1",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "乳腺腺泡細胞",
              "func": "製造乳汁"
            },
            {
              "num": "2",
              "name": "肌上皮細胞",
              "func": "收縮射乳"
            },
            {
              "num": "3",
              "name": "乳管",
              "func": "乳汁通道"
            },
            {
              "num": "4",
              "name": "下視丘多巴胺",
              "func": "抑制泌乳激素（PRL）"
            },
            {
              "num": "5",
              "name": "前葉泌乳激素",
              "func": "製乳"
            },
            {
              "num": "6",
              "name": "後葉催產素",
              "func": "射乳"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L6-p1"
        },
        {
          "id": "p2",
          "btnText": "產後開始製乳",
          "img": "figures/pregnancy-lactation-breast.svg",
          "ratio": "4 / 3",
          "caption": "胎盤娩出後，動情激素與黃體激素下降，泌乳激素（PRL）的造乳作用才顯現。乳腺腺泡細胞負責製乳。",
          "highlightNums": [
            "1",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "乳腺腺泡細胞",
              "func": "製造乳汁"
            },
            {
              "num": "2",
              "name": "肌上皮細胞",
              "func": "收縮射乳"
            },
            {
              "num": "3",
              "name": "乳管",
              "func": "乳汁通道"
            },
            {
              "num": "4",
              "name": "下視丘多巴胺",
              "func": "抑制泌乳激素（PRL）"
            },
            {
              "num": "5",
              "name": "前葉泌乳激素",
              "func": "製乳"
            },
            {
              "num": "6",
              "name": "後葉催產素",
              "func": "射乳"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L6-p2"
        },
        {
          "id": "p3",
          "btnText": "吸吮減少抑制",
          "img": "figures/pregnancy-lactation-breast.svg",
          "ratio": "4 / 3",
          "caption": "吸吮\n→ 下視丘多巴胺對泌乳激素（PRL）的抑制減少\n→ 促進造乳\n持續吸吮可維持這個神經內分泌反射，並影響生殖軸。",
          "highlightNums": [
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "乳腺腺泡細胞",
              "func": "製造乳汁"
            },
            {
              "num": "2",
              "name": "肌上皮細胞",
              "func": "收縮射乳"
            },
            {
              "num": "3",
              "name": "乳管",
              "func": "乳汁通道"
            },
            {
              "num": "4",
              "name": "下視丘多巴胺",
              "func": "抑制泌乳激素（PRL）"
            },
            {
              "num": "5",
              "name": "前葉泌乳激素",
              "func": "製乳"
            },
            {
              "num": "6",
              "name": "後葉催產素",
              "func": "射乳"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L6-p3"
        },
        {
          "id": "p4",
          "btnText": "射乳靠催產素",
          "img": "figures/pregnancy-lactation-breast.svg",
          "ratio": "4 / 3",
          "caption": "吸吮感覺傳到下視丘\n→ 催產素製造，由後葉釋放\n→ 經血液到乳房\n→ 腺泡外的肌上皮細胞收縮\n→ 乳汁擠向乳管\n吸吮一側可引起兩側射乳，嬰兒哭聲也能觸發。",
          "highlightNums": [
            "2",
            "3",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "乳腺腺泡細胞",
              "func": "製造乳汁"
            },
            {
              "num": "2",
              "name": "肌上皮細胞",
              "func": "收縮射乳"
            },
            {
              "num": "3",
              "name": "乳管",
              "func": "乳汁通道"
            },
            {
              "num": "4",
              "name": "下視丘多巴胺",
              "func": "抑制泌乳激素（PRL）"
            },
            {
              "num": "5",
              "name": "前葉泌乳激素",
              "func": "製乳"
            },
            {
              "num": "6",
              "name": "後葉催產素",
              "func": "射乳"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L6-p4"
        },
        {
          "id": "p5",
          "btnText": "製乳和射乳不同",
          "img": "figures/pregnancy-lactation-breast.svg",
          "ratio": "4 / 3",
          "caption": "泌乳激素（PRL）負責製乳，催產素負責射乳；有乳汁製造，和能順利射出不是同一個過程。",
          "highlightNums": [
            "5",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "乳腺腺泡細胞",
              "func": "製造乳汁"
            },
            {
              "num": "2",
              "name": "肌上皮細胞",
              "func": "收縮射乳"
            },
            {
              "num": "3",
              "name": "乳管",
              "func": "乳汁通道"
            },
            {
              "num": "4",
              "name": "下視丘多巴胺",
              "func": "抑制泌乳激素（PRL）"
            },
            {
              "num": "5",
              "name": "前葉泌乳激素",
              "func": "製乳"
            },
            {
              "num": "6",
              "name": "後葉催產素",
              "func": "射乳"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "pregnancy-lactation-node-L6-p5"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "懷孕期間乳汁製造被抑制的原因是？",
          "options": [
            {
              "id": "o0",
              "text": "動情激素與黃體激素濃度高"
            },
            {
              "id": "o1",
              "text": "泌乳激素完全不分泌"
            },
            {
              "id": "o2",
              "text": "人類胎盤泌乳素太低"
            },
            {
              "id": "o3",
              "text": "催產素太高"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "孕期高動情與黃體激素抑制泌乳激素（PRL）造乳作用。",
          "hint": "",
          "feedbackCorrect": "孕期高動情與黃體激素抑制泌乳激素（PRL）造乳作用。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-6-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "嬰兒吸吮母親乳頭，會促進哪兩種激素分泌？",
          "options": [
            {
              "id": "o0",
              "text": "泌乳激素與催產素"
            },
            {
              "id": "o1",
              "text": "泌乳激素與多巴胺"
            },
            {
              "id": "o2",
              "text": "催產素與多巴胺"
            },
            {
              "id": "o3",
              "text": "動情激素與黃體激素"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "吸吮減少多巴胺抑制而促泌乳激素（PRL）造乳，也促進催產素射乳。",
          "hint": "",
          "feedbackCorrect": "吸吮減少多巴胺抑制而促泌乳激素（PRL）造乳，也促進催產素射乳。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-6-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "產後持續全母乳哺餵兩週的母親，動情激素與黃體激素和產前相比如何？",
          "options": [
            {
              "id": "o0",
              "text": "兩者都下降"
            },
            {
              "id": "o1",
              "text": "兩者都上升"
            },
            {
              "id": "o2",
              "text": "動情激素上升、黃體激素下降"
            },
            {
              "id": "o3",
              "text": "動情激素下降、黃體激素上升"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "胎盤娩出後動情與黃體激素下降，泌乳激素（PRL）作用才顯現。",
          "hint": "",
          "feedbackCorrect": "胎盤娩出後動情與黃體激素下降，泌乳激素（PRL）作用才顯現。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "pregnancy-lactation-level-6-3",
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
    "finish": "從受精、著床、胎盤激素到分娩與泌乳，一路接起來了。"
  },
  "ending": {
    "prompt": "重點整理",
    "completeMessage": "懷孕期間的激素接力、分娩的正回饋與泌乳的分工接起來了。",
    "steps": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "人類絨毛膜促性腺激素（hCG）由哪裡分泌？",
        "options": [
          {
            "id": "o0",
            "text": "胚胎的滋養層細胞"
          },
          {
            "id": "o1",
            "text": "母體腦下垂體前葉"
          },
          {
            "id": "o2",
            "text": "母體卵巢"
          },
          {
            "id": "o3",
            "text": "胎兒腎上腺"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "hCG由著床胚胎的滋養層細胞分泌，不由母體前葉分泌。",
        "hint": "",
        "feedbackCorrect": "hCG由著床胚胎的滋養層細胞分泌，不由母體前葉分泌。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-ending-1",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "乳汁射出靠哪一種細胞收縮？",
        "options": [
          {
            "id": "o0",
            "text": "腺泡外的肌上皮細胞"
          },
          {
            "id": "o1",
            "text": "乳腺腺泡細胞"
          },
          {
            "id": "o2",
            "text": "乳管"
          },
          {
            "id": "o3",
            "text": "子宮平滑肌"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "催產素使腺泡外肌上皮細胞收縮。",
        "hint": "",
        "feedbackCorrect": "催產素使腺泡外肌上皮細胞收縮。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-ending-2",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "懷孕約幾週後，胎盤可以取代黃體？",
        "options": [
          {
            "id": "o0",
            "text": "約6週"
          },
          {
            "id": "o1",
            "text": "約1週"
          },
          {
            "id": "o2",
            "text": "約20週"
          },
          {
            "id": "o3",
            "text": "分娩前一天"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "懷孕6週後胎盤可取代黃體；8週後黃體開始退化。",
        "hint": "",
        "feedbackCorrect": "懷孕6週後胎盤可取代黃體；8週後黃體開始退化。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-ending-3",
        "quizNoFigure": true
      }
    ]
  },
  "truefalse": [
    {
      "id": "pregnancy-lactation-tf-1",
      "statement": "受精完成的當下，胚胎就已經著床。",
      "answer": false,
      "feedback": "受精在輸卵管壺腹，著床在子宮內膜，是前後不同事件。",
      "template": "choice",
      "mode": "single",
      "prompt": "受精完成的當下，胚胎就已經著床。",
      "feedbackWrong": "受精在輸卵管壺腹，著床在子宮內膜，是前後不同事件。",
      "feedbackCorrect": "受精在輸卵管壺腹，著床在子宮內膜，是前後不同事件。",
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
      "id": "pregnancy-lactation-tf-2",
      "statement": "製造乳汁和乳汁射出是同一個動作。",
      "answer": false,
      "feedback": "泌乳激素（PRL）製乳，催產素射乳；兩者是不同過程。",
      "template": "choice",
      "mode": "single",
      "prompt": "製造乳汁和乳汁射出是同一個動作。",
      "feedbackWrong": "泌乳激素（PRL）製乳，催產素射乳；兩者是不同過程。",
      "feedbackCorrect": "泌乳激素（PRL）製乳，催產素射乳；兩者是不同過程。",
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
      "id": "pregnancy-lactation-tf-3",
      "statement": "分娩時催產素與子宮收縮的關係屬於負回饋。",
      "answer": false,
      "feedback": "分娩是正回饋，不是負回饋。",
      "template": "choice",
      "mode": "single",
      "prompt": "分娩時催產素與子宮收縮的關係屬於負回饋。",
      "feedbackWrong": "分娩是正回饋，不是負回饋。",
      "feedbackCorrect": "分娩是正回饋，不是負回饋。",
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
        "prompt": "單套的精子和卵結合後，形成什麼？",
        "options": [
          {
            "id": "o0",
            "text": "雙套的合子"
          },
          {
            "id": "o1",
            "text": "單套的合子"
          },
          {
            "id": "o2",
            "text": "兩個配子"
          },
          {
            "id": "o3",
            "text": "滋養層"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "受精後的合子為雙套。",
        "hint": "",
        "feedbackCorrect": "受精後的合子為雙套。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-foundation-q01",
        "quizNoFigure": true,
        "revisitLevel": "L1",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "精子靠什麼穿過卵的外層？",
        "options": [
          {
            "id": "o0",
            "text": "尖體酶"
          },
          {
            "id": "o1",
            "text": "滋養層"
          },
          {
            "id": "o2",
            "text": "皮質小泡"
          },
          {
            "id": "o3",
            "text": "透明層"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "尖體酶協助穿過卵外層。",
        "hint": "",
        "feedbackCorrect": "尖體酶協助穿過卵外層。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-foundation-q02",
        "quizNoFigure": true,
        "revisitLevel": "L2",
        "timeLimit": 40
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "受孕後大約多少天，可以在尿中測到人類絨毛膜促性腺激素（hCG）？",
        "options": [
          {
            "id": "o0",
            "text": "約14日"
          },
          {
            "id": "o1",
            "text": "約1日"
          },
          {
            "id": "o2",
            "text": "約3個月"
          },
          {
            "id": "o3",
            "text": "約6個月"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "受孕約14日可測，9–12週達高峰。",
        "hint": "",
        "feedbackCorrect": "受孕約14日可測，9–12週達高峰。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-foundation-q03",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "人類絨毛膜促體乳激素（hCS）的另一個名稱是？",
        "options": [
          {
            "id": "o0",
            "text": "人類胎盤泌乳素（hPL）"
          },
          {
            "id": "o1",
            "text": "人類絨毛膜促性腺激素（hCG）"
          },
          {
            "id": "o2",
            "text": "泌乳激素（PRL）"
          },
          {
            "id": "o3",
            "text": "雌三醇（E3）"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "hCS與人類胎盤泌乳素（hPL）為同一激素的名稱。",
        "hint": "",
        "feedbackCorrect": "hCS與人類胎盤泌乳素（hPL）為同一激素的名稱。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-foundation-q04",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "分娩時，催產素直接作用在哪裡？",
        "options": [
          {
            "id": "o0",
            "text": "子宮平滑肌"
          },
          {
            "id": "o1",
            "text": "子宮內膜"
          },
          {
            "id": "o2",
            "text": "卵巢"
          },
          {
            "id": "o3",
            "text": "乳腺腺泡細胞"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "催產素直接作用子宮平滑肌，持續加強收縮。",
        "hint": "",
        "feedbackCorrect": "催產素直接作用子宮平滑肌，持續加強收縮。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-foundation-q05",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "乳腺中負責製造乳汁的是？",
        "options": [
          {
            "id": "o0",
            "text": "乳腺腺泡細胞"
          },
          {
            "id": "o1",
            "text": "肌上皮細胞"
          },
          {
            "id": "o2",
            "text": "乳管"
          },
          {
            "id": "o3",
            "text": "下視丘"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "乳腺腺泡細胞負責製乳。",
        "hint": "",
        "feedbackCorrect": "乳腺腺泡細胞負責製乳。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-foundation-q06",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 40
      }
    ],
    "case": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "市售驗孕試劑檢測的是尿中哪一種激素？",
        "options": [
          {
            "id": "o0",
            "text": "人類絨毛膜促性腺激素（hCG）"
          },
          {
            "id": "o1",
            "text": "黃體生成素（LH）"
          },
          {
            "id": "o2",
            "text": "人類胎盤泌乳素（hPL）"
          },
          {
            "id": "o3",
            "text": "泌乳激素（PRL）"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "懷孕早期可在尿中測得人類絨毛膜促性腺激素（hCG）。",
        "hint": "",
        "feedbackCorrect": "懷孕早期可在尿中測得人類絨毛膜促性腺激素（hCG）。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-case-q01",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "一位哺乳中的母親聽到嬰兒哭聲，乳汁就自己流出來。主要是哪一種激素的作用？",
        "options": [
          {
            "id": "o0",
            "text": "催產素"
          },
          {
            "id": "o1",
            "text": "泌乳激素"
          },
          {
            "id": "o2",
            "text": "動情激素"
          },
          {
            "id": "o3",
            "text": "人類胎盤泌乳素"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "嬰兒哭聲亦可觸發射乳，射乳由催產素引起。",
        "hint": "",
        "feedbackCorrect": "嬰兒哭聲亦可觸發射乳，射乳由催產素引起。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-case-q02",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 55
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "一位孕婦在懷孕中後期出現血糖偏高（妊娠糖尿病）。下列哪一種激素最可能參與？",
        "options": [
          {
            "id": "o0",
            "text": "人類胎盤泌乳素（hPL）"
          },
          {
            "id": "o1",
            "text": "人類絨毛膜促性腺激素（hCG）"
          },
          {
            "id": "o2",
            "text": "黃體激素"
          },
          {
            "id": "o3",
            "text": "催產素"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "人類胎盤泌乳素（hPL）降低母體葡萄糖利用、增加脂肪酸分解，使母體血糖不易被利用。",
        "hint": "",
        "feedbackCorrect": "人類胎盤泌乳素（hPL）降低母體葡萄糖利用、增加脂肪酸分解，使母體血糖不易被利用。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-case-q03",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 65
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "胎盤娩出後，母親才開始大量製造乳汁。泌乳激素（PRL）的造乳作用為何此時才顯現？",
        "options": [
          {
            "id": "o0",
            "text": "動情激素與黃體激素下降，抑制作用解除"
          },
          {
            "id": "o1",
            "text": "動情激素與黃體激素上升，促進作用增強"
          },
          {
            "id": "o2",
            "text": "催產素分泌增加，直接促使腺泡製乳"
          },
          {
            "id": "o3",
            "text": "黃體重新形成，分泌激素促使製乳"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胎盤娩出後，動情激素與黃體激素下降，對PRL造乳作用的抑制解除；催產素負責射乳，不負責製乳。",
        "hint": "",
        "feedbackCorrect": "胎盤娩出後，動情激素與黃體激素下降，對PRL造乳作用的抑制解除；催產素負責射乳，不負責製乳。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-case-q04",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 80
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "分娩時，子宮牽張與收縮會促使哪一種激素增加？",
        "options": [
          {
            "id": "o0",
            "text": "催產素"
          },
          {
            "id": "o1",
            "text": "人類胎盤泌乳素（hPL）"
          },
          {
            "id": "o2",
            "text": "動情激素"
          },
          {
            "id": "o3",
            "text": "黃體激素"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "子宮牽張與收縮促使催產素增加，催產素再加強子宮收縮。",
        "hint": "",
        "feedbackCorrect": "子宮牽張與收縮促使催產素增加，催產素再加強子宮收縮。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "pregnancy-lactation-case-q05",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 50
      }
    ],
    "passMessage": "兩階段都完成了！",
    "failMessage": "這一題再想一想，回顧後從本階段第一題重新開始。"
  },
  "tracking": {
    "nodeIds": [
      "pregnancy-lactation-node-L1-text",
      "pregnancy-lactation-node-L2-p1",
      "pregnancy-lactation-node-L2-p2",
      "pregnancy-lactation-node-L2-p3",
      "pregnancy-lactation-node-L3-p1",
      "pregnancy-lactation-node-L3-p2",
      "pregnancy-lactation-node-L3-p3",
      "pregnancy-lactation-node-L3-p4",
      "pregnancy-lactation-node-L3-p5",
      "pregnancy-lactation-node-L4-p1",
      "pregnancy-lactation-node-L4-p2",
      "pregnancy-lactation-node-L4-p3",
      "pregnancy-lactation-node-L4-p4",
      "pregnancy-lactation-node-L5-p1",
      "pregnancy-lactation-node-L5-p2",
      "pregnancy-lactation-node-L5-p3",
      "pregnancy-lactation-node-L6-p1",
      "pregnancy-lactation-node-L6-p2",
      "pregnancy-lactation-node-L6-p3",
      "pregnancy-lactation-node-L6-p4",
      "pregnancy-lactation-node-L6-p5"
    ],
    "questionIds": {
      "levels": {
        "L1": [
          "pregnancy-lactation-level-1-1",
          "pregnancy-lactation-level-1-2",
          "pregnancy-lactation-level-1-3"
        ],
        "L2": [
          "pregnancy-lactation-level-2-1",
          "pregnancy-lactation-level-2-2",
          "pregnancy-lactation-level-2-3"
        ],
        "L3": [
          "pregnancy-lactation-level-3-1",
          "pregnancy-lactation-level-3-2",
          "pregnancy-lactation-level-3-3"
        ],
        "L4": [
          "pregnancy-lactation-level-4-1",
          "pregnancy-lactation-level-4-2",
          "pregnancy-lactation-level-4-3"
        ],
        "L5": [
          "pregnancy-lactation-level-5-1",
          "pregnancy-lactation-level-5-2"
        ],
        "L6": [
          "pregnancy-lactation-level-6-1",
          "pregnancy-lactation-level-6-2",
          "pregnancy-lactation-level-6-3"
        ]
      },
      "ending": [
        "pregnancy-lactation-ending-1",
        "pregnancy-lactation-ending-2",
        "pregnancy-lactation-ending-3"
      ],
      "truefalse": [
        "pregnancy-lactation-tf-1",
        "pregnancy-lactation-tf-2",
        "pregnancy-lactation-tf-3"
      ],
      "foundation": [
        "pregnancy-lactation-foundation-q01",
        "pregnancy-lactation-foundation-q02",
        "pregnancy-lactation-foundation-q03",
        "pregnancy-lactation-foundation-q04",
        "pregnancy-lactation-foundation-q05",
        "pregnancy-lactation-foundation-q06"
      ],
      "case": [
        "pregnancy-lactation-case-q01",
        "pregnancy-lactation-case-q02",
        "pregnancy-lactation-case-q03",
        "pregnancy-lactation-case-q04",
        "pregnancy-lactation-case-q05"
      ]
    },
    "nodeTotal": 21,
    "questionTotal": 34
  },
  "quizRetryMode": "revisit"
};
