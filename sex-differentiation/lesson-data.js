window.MaterialShellContent = {
  "title": "性分化與配子的減數分裂",
  "slug": "sex-differentiation",
  "activityId": "repro-sex-differentiation-v1",
  "materialVersion": "sex-differentiation-ag1",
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
    "prompt": "先複習染色體、單套與雙套，再看性染色體與巴氏體、男女減數分裂的時程差異、性腺怎麼分化、生殖管道與外生殖器怎麼分化，最後對照性染色體數目異常。"
  },
  "levels": [
    {
      "id": "L1",
      "title": "基礎背景：染色體、套數與性腺",
      "summary": "先認識體細胞的染色體數、單套與雙套，以及性腺的任務是產生配子。",
      "items": "先認識體細胞的染色體數、單套與雙套，以及性腺的任務是產生配子。",
      "noFigure": true,
      "body": "① 一般人體的體細胞有46條染色體；性染色體典型男性是XY、女性是XX。\n② 男女的配子都要經過兩次減數分裂，形成單套染色體的細胞。\n③ 套數和染色分體要分開看：初級卵母細胞是雙套，次級卵母細胞是單套；單套的每條染色體仍可含兩條姊妹染色分體。\n④ 性腺負責產生配子與激素：女性是卵巢，男性是睪丸。",
      "nodeId": "sex-differentiation-node-L1-text",
      "states": [],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "一般人體的體細胞有幾條染色體？",
          "options": [
            {
              "id": "o0",
              "text": "46條"
            },
            {
              "id": "o1",
              "text": "23條"
            },
            {
              "id": "o2",
              "text": "44條"
            },
            {
              "id": "o3",
              "text": "92條"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "一般體細胞有46條染色體。",
          "hint": "",
          "feedbackCorrect": "一般體細胞有46條染色體。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-1-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "配子經過兩次減數分裂後，染色體是幾套？",
          "options": [
            {
              "id": "o0",
              "text": "單套"
            },
            {
              "id": "o1",
              "text": "雙套"
            },
            {
              "id": "o2",
              "text": "三套"
            },
            {
              "id": "o3",
              "text": "四套"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "男女配子均經兩次減數分裂形成單套染色體細胞。",
          "hint": "",
          "feedbackCorrect": "男女配子均經兩次減數分裂形成單套染色體細胞。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-1-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "女性負責產生配子的性腺是？",
          "options": [
            {
              "id": "o0",
              "text": "卵巢"
            },
            {
              "id": "o1",
              "text": "睪丸"
            },
            {
              "id": "o2",
              "text": "初級卵母細胞"
            },
            {
              "id": "o3",
              "text": "次級卵母細胞"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "性腺負責產生配子與激素：女性是卵巢，男性是睪丸。",
          "hint": "",
          "feedbackCorrect": "性腺負責產生配子與激素：女性是卵巢，男性是睪丸。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-1-3",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L2",
      "title": "性染色體與巴氏體",
      "summary": "女性的兩個X之中有一個不活化並濃縮成巴氏體；典型男性細胞沒有巴氏體。",
      "items": "女性的兩個X之中有一個不活化並濃縮成巴氏體；典型男性細胞沒有巴氏體。",
      "states": [
        {
          "id": "p1",
          "btnText": "46條與性染色體",
          "img": "figures/sex-differentiation-karyotype.svg",
          "ratio": "4 / 3",
          "caption": "一般體細胞有46條染色體，性染色體典型男性XY、女性XX。",
          "highlightNums": [
            "1",
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "體細胞染色體",
              "func": "一般46條"
            },
            {
              "num": "2",
              "name": "46,XX",
              "func": "典型女性"
            },
            {
              "num": "3",
              "name": "46,XY",
              "func": "典型男性"
            },
            {
              "num": "4",
              "name": "巴氏體",
              "func": "不活化並濃縮的X"
            },
            {
              "num": "5",
              "name": "47,XXY",
              "func": "克林菲爾特氏症"
            },
            {
              "num": "6",
              "name": "45,XO",
              "func": "透納氏症"
            },
            {
              "num": "7",
              "name": "47,XXX",
              "func": "三染色體X"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L2-p1"
        },
        {
          "id": "p2",
          "btnText": "巴氏體",
          "img": "figures/sex-differentiation-karyotype.svg",
          "ratio": "4 / 3",
          "caption": "女性細胞的一個X染色體不活化並濃縮，形成巴氏體；典型男性XY細胞沒有巴氏體。",
          "highlightNums": [
            "2",
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "體細胞染色體",
              "func": "一般46條"
            },
            {
              "num": "2",
              "name": "46,XX",
              "func": "典型女性"
            },
            {
              "num": "3",
              "name": "46,XY",
              "func": "典型男性"
            },
            {
              "num": "4",
              "name": "巴氏體",
              "func": "不活化並濃縮的X"
            },
            {
              "num": "5",
              "name": "47,XXY",
              "func": "克林菲爾特氏症"
            },
            {
              "num": "6",
              "name": "45,XO",
              "func": "透納氏症"
            },
            {
              "num": "7",
              "name": "47,XXX",
              "func": "三染色體X"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L2-p2"
        },
        {
          "id": "p3",
          "btnText": "配子和合子不同",
          "img": "figures/sex-differentiation-meiosis.svg",
          "ratio": "4 / 3",
          "caption": "精子與卵是單套染色體，和受精後的合子不同。",
          "highlightNums": [
            "3",
            "4",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "精原／卵原細胞",
              "func": "雙套"
            },
            {
              "num": "2",
              "name": "初級精母／卵母細胞",
              "func": "雙套"
            },
            {
              "num": "3",
              "name": "次級精母／卵母細胞",
              "func": "單套"
            },
            {
              "num": "4",
              "name": "精細胞",
              "func": "四個"
            },
            {
              "num": "5",
              "name": "卵",
              "func": "一個"
            },
            {
              "num": "6",
              "name": "極體",
              "func": "無受精能力"
            },
            {
              "num": "7",
              "name": "停在前期I",
              "func": "女性胚胎期起"
            },
            {
              "num": "8",
              "name": "停在中期II",
              "func": "排卵時"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L2-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "女性細胞形成巴氏體，是因為什麼？",
          "options": [
            {
              "id": "o0",
              "text": "一個X染色體不活化並濃縮"
            },
            {
              "id": "o1",
              "text": "多出一條Y染色體"
            },
            {
              "id": "o2",
              "text": "兩個X都不活化"
            },
            {
              "id": "o3",
              "text": "Y染色體濃縮"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "女性一個X不活化並濃縮形成巴氏體。",
          "hint": "",
          "feedbackCorrect": "女性一個X不活化並濃縮形成巴氏體。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-2-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "典型男性（XY）的細胞有幾個巴氏體？",
          "options": [
            {
              "id": "o0",
              "text": "0個"
            },
            {
              "id": "o1",
              "text": "1個"
            },
            {
              "id": "o2",
              "text": "2個"
            },
            {
              "id": "o3",
              "text": "46個"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "XY細胞不具巴氏體。",
          "hint": "",
          "feedbackCorrect": "XY細胞不具巴氏體。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-2-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "女性細胞中，不活化並濃縮、貼在核膜內側的X染色體稱為什麼？",
          "options": [
            {
              "id": "o0",
              "text": "巴氏體"
            },
            {
              "id": "o1",
              "text": "極體"
            },
            {
              "id": "o2",
              "text": "中心粒"
            },
            {
              "id": "o3",
              "text": "核仁"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "巴氏體是不活化並濃縮的X染色體；極體是卵子生成時分出的小細胞。",
          "hint": "它是兩個X之中「關掉」的那一個。",
          "feedbackCorrect": "巴氏體是不活化並濃縮的X染色體；極體是卵子生成時分出的小細胞。",
          "bankEligible": false,
          "quizImgState": null,
          "id": "sex-differentiation-level-2-3",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L3",
      "title": "減數分裂：男女的時程不同",
      "summary": "男性青春期才開始、接續完成，形成四個精細胞；女性胚胎期就開始，停在前期I與中期II，受精時才完成。",
      "items": "男性青春期才開始、接續完成，形成四個精細胞；女性胚胎期就開始，停在前期I與中期II，受精時才完成。",
      "states": [
        {
          "id": "p1",
          "btnText": "共同點",
          "img": "figures/sex-differentiation-meiosis.svg",
          "ratio": "4 / 3",
          "caption": "男女配子都經兩次減數分裂，形成單套染色體的細胞；次級精母細胞與次級卵母細胞都是單套。",
          "highlightNums": [
            "1",
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "精原／卵原細胞",
              "func": "雙套"
            },
            {
              "num": "2",
              "name": "初級精母／卵母細胞",
              "func": "雙套"
            },
            {
              "num": "3",
              "name": "次級精母／卵母細胞",
              "func": "單套"
            },
            {
              "num": "4",
              "name": "精細胞",
              "func": "四個"
            },
            {
              "num": "5",
              "name": "卵",
              "func": "一個"
            },
            {
              "num": "6",
              "name": "極體",
              "func": "無受精能力"
            },
            {
              "num": "7",
              "name": "停在前期I",
              "func": "女性胚胎期起"
            },
            {
              "num": "8",
              "name": "停在中期II",
              "func": "排卵時"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L3-p1"
        },
        {
          "id": "p2",
          "btnText": "男性",
          "img": "figures/sex-differentiation-meiosis.svg",
          "ratio": "4 / 3",
          "caption": "男性青春期開始減數分裂，開始後接續進行，一個初級精母細胞最後形成四個精細胞。",
          "highlightNums": [
            "2",
            "3",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "精原／卵原細胞",
              "func": "雙套"
            },
            {
              "num": "2",
              "name": "初級精母／卵母細胞",
              "func": "雙套"
            },
            {
              "num": "3",
              "name": "次級精母／卵母細胞",
              "func": "單套"
            },
            {
              "num": "4",
              "name": "精細胞",
              "func": "四個"
            },
            {
              "num": "5",
              "name": "卵",
              "func": "一個"
            },
            {
              "num": "6",
              "name": "極體",
              "func": "無受精能力"
            },
            {
              "num": "7",
              "name": "停在前期I",
              "func": "女性胚胎期起"
            },
            {
              "num": "8",
              "name": "停在中期II",
              "func": "排卵時"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L3-p2"
        },
        {
          "id": "p3",
          "btnText": "女性的第一個停點",
          "img": "figures/sex-differentiation-meiosis.svg",
          "ratio": "4 / 3",
          "caption": "卵子生成始於胚胎期\n→ 初級卵母細胞停在前期I\n→ 排卵前才完成第一次減數分裂\n→ 成為次級卵母細胞與極體",
          "highlightNums": [
            "2",
            "3",
            "6",
            "7"
          ],
          "legends": [
            {
              "num": "1",
              "name": "精原／卵原細胞",
              "func": "雙套"
            },
            {
              "num": "2",
              "name": "初級精母／卵母細胞",
              "func": "雙套"
            },
            {
              "num": "3",
              "name": "次級精母／卵母細胞",
              "func": "單套"
            },
            {
              "num": "4",
              "name": "精細胞",
              "func": "四個"
            },
            {
              "num": "5",
              "name": "卵",
              "func": "一個"
            },
            {
              "num": "6",
              "name": "極體",
              "func": "無受精能力"
            },
            {
              "num": "7",
              "name": "停在前期I",
              "func": "女性胚胎期起"
            },
            {
              "num": "8",
              "name": "停在中期II",
              "func": "排卵時"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L3-p3"
        },
        {
          "id": "p4",
          "btnText": "女性的第二個停點",
          "img": "figures/sex-differentiation-meiosis.svg",
          "ratio": "4 / 3",
          "caption": "排卵時次級卵母細胞停在中期II\n→ 受精刺激才完成第二次分裂\n分裂不對等，大部分細胞質留給一個卵，極體沒有受精能力。",
          "highlightNums": [
            "3",
            "5",
            "6",
            "8"
          ],
          "legends": [
            {
              "num": "1",
              "name": "精原／卵原細胞",
              "func": "雙套"
            },
            {
              "num": "2",
              "name": "初級精母／卵母細胞",
              "func": "雙套"
            },
            {
              "num": "3",
              "name": "次級精母／卵母細胞",
              "func": "單套"
            },
            {
              "num": "4",
              "name": "精細胞",
              "func": "四個"
            },
            {
              "num": "5",
              "name": "卵",
              "func": "一個"
            },
            {
              "num": "6",
              "name": "極體",
              "func": "無受精能力"
            },
            {
              "num": "7",
              "name": "停在前期I",
              "func": "女性胚胎期起"
            },
            {
              "num": "8",
              "name": "停在中期II",
              "func": "排卵時"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L3-p4"
        },
        {
          "id": "p5",
          "btnText": "套數與染色分體",
          "img": "figures/sex-differentiation-meiosis.svg",
          "ratio": "4 / 3",
          "caption": "初級卵母細胞是雙套，次級卵母細胞是單套；單套的每條染色體仍含兩條姊妹染色分體，不叫「成對同源染色體」。",
          "highlightNums": [
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "精原／卵原細胞",
              "func": "雙套"
            },
            {
              "num": "2",
              "name": "初級精母／卵母細胞",
              "func": "雙套"
            },
            {
              "num": "3",
              "name": "次級精母／卵母細胞",
              "func": "單套"
            },
            {
              "num": "4",
              "name": "精細胞",
              "func": "四個"
            },
            {
              "num": "5",
              "name": "卵",
              "func": "一個"
            },
            {
              "num": "6",
              "name": "極體",
              "func": "無受精能力"
            },
            {
              "num": "7",
              "name": "停在前期I",
              "func": "女性胚胎期起"
            },
            {
              "num": "8",
              "name": "停在中期II",
              "func": "排卵時"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L3-p5"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "男女生殖細胞開始減數分裂的時期分別是？",
          "options": [
            {
              "id": "o0",
              "text": "男性青春期，女性胚胎期"
            },
            {
              "id": "o1",
              "text": "男性胚胎期，女性青春期"
            },
            {
              "id": "o2",
              "text": "兩者都在胚胎期"
            },
            {
              "id": "o3",
              "text": "兩者都在青春期"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "男性青春期開始；女性卵子生成始於胚胎期。",
          "hint": "",
          "feedbackCorrect": "男性青春期開始；女性卵子生成始於胚胎期。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-3-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "次級卵母細胞在什麼時候完成第二次減數分裂？",
          "options": [
            {
              "id": "o0",
              "text": "受精時"
            },
            {
              "id": "o1",
              "text": "排卵時"
            },
            {
              "id": "o2",
              "text": "出生時"
            },
            {
              "id": "o3",
              "text": "青春期"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "排出時停中期II，受精刺激才完成第二次分裂。",
          "hint": "",
          "feedbackCorrect": "排出時停中期II，受精刺激才完成第二次分裂。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-3-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "排卵時，卵母細胞的減數分裂停在哪一期？",
          "options": [
            {
              "id": "o0",
              "text": "第二次減數分裂中期"
            },
            {
              "id": "o1",
              "text": "第一次減數分裂前期"
            },
            {
              "id": "o2",
              "text": "已完成兩次減數分裂"
            },
            {
              "id": "o3",
              "text": "尚未開始減數分裂"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "排卵時次級卵母細胞停在中期II。",
          "hint": "",
          "feedbackCorrect": "排卵時次級卵母細胞停在中期II。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-3-3",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "雌性生殖細胞中，哪一種具有23條單套染色體，且每條染色體含兩條姊妹染色分體？",
          "options": [
            {
              "id": "o0",
              "text": "次級卵母細胞"
            },
            {
              "id": "o1",
              "text": "卵原細胞"
            },
            {
              "id": "o2",
              "text": "初級卵母細胞"
            },
            {
              "id": "o3",
              "text": "極體以外的所有細胞"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "次級卵母細胞為單套，每條染色體仍含兩條姊妹染色分體；初級卵母細胞是雙套。",
          "hint": "雙套的那一種先排除。",
          "feedbackCorrect": "次級卵母細胞為單套，每條染色體仍含兩條姊妹染色分體；初級卵母細胞是雙套。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-3-4",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L4",
      "title": "性腺的分化",
      "summary": "原始性腺起於生殖脊，兩性起初相同；有Y染色體的睪丸決定因子（TDF）時髓質成睪丸，沒有TDF時皮質成卵巢；約第7–8週明顯分化。",
      "items": "原始性腺起於生殖脊，兩性起初相同；有Y染色體的睪丸決定因子（TDF）時髓質成睪丸，沒有TDF時皮質成卵巢；約第7–8週明顯分化。",
      "states": [
        {
          "id": "p1",
          "btnText": "原始性腺",
          "img": "figures/sex-differentiation-gonad.svg",
          "ratio": "4 / 3",
          "caption": "原始性腺起於胚胎的生殖脊，早期有皮質與髓質，起初兩性構造相同。",
          "highlightNums": [
            "1",
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "生殖脊",
              "func": "原始性腺起源"
            },
            {
              "num": "2",
              "name": "皮質",
              "func": "女性發育成卵巢"
            },
            {
              "num": "3",
              "name": "髓質",
              "func": "男性發育成睪丸"
            },
            {
              "num": "4",
              "name": "睪丸",
              "func": "髓質發育"
            },
            {
              "num": "5",
              "name": "卵巢",
              "func": "皮質發育"
            },
            {
              "num": "6",
              "name": "睪丸決定因子（TDF）",
              "func": "位在Y染色體"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L4-p1"
        },
        {
          "id": "p2",
          "btnText": "有決定因子：睪丸",
          "img": "figures/sex-differentiation-gonad.svg",
          "ratio": "4 / 3",
          "caption": "男性Y染色體上的睪丸決定因子（TDF）\n→ 髓質發育成睪丸\n→ 皮質退化",
          "highlightNums": [
            "3",
            "4",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "生殖脊",
              "func": "原始性腺起源"
            },
            {
              "num": "2",
              "name": "皮質",
              "func": "女性發育成卵巢"
            },
            {
              "num": "3",
              "name": "髓質",
              "func": "男性發育成睪丸"
            },
            {
              "num": "4",
              "name": "睪丸",
              "func": "髓質發育"
            },
            {
              "num": "5",
              "name": "卵巢",
              "func": "皮質發育"
            },
            {
              "num": "6",
              "name": "睪丸決定因子（TDF）",
              "func": "位在Y染色體"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L4-p2"
        },
        {
          "id": "p3",
          "btnText": "沒有決定因子：卵巢",
          "img": "figures/sex-differentiation-gonad.svg",
          "ratio": "4 / 3",
          "caption": "女性沒有睪丸決定因子（TDF）時，髓質退化，皮質發育成卵巢。約第7–8週開始明顯分化。",
          "highlightNums": [
            "2",
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "生殖脊",
              "func": "原始性腺起源"
            },
            {
              "num": "2",
              "name": "皮質",
              "func": "女性發育成卵巢"
            },
            {
              "num": "3",
              "name": "髓質",
              "func": "男性發育成睪丸"
            },
            {
              "num": "4",
              "name": "睪丸",
              "func": "髓質發育"
            },
            {
              "num": "5",
              "name": "卵巢",
              "func": "皮質發育"
            },
            {
              "num": "6",
              "name": "睪丸決定因子（TDF）",
              "func": "位在Y染色體"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L4-p3"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "原始性腺的髓質發育、皮質退化，主要取決於下列何者？",
          "options": [
            {
              "id": "o0",
              "text": "Y染色體上的睪丸決定因子（TDF）"
            },
            {
              "id": "o1",
              "text": "一條X染色體不活化而濃縮成巴氏體"
            },
            {
              "id": "o2",
              "text": "細胞內的兩條X染色體都維持活化"
            },
            {
              "id": "o3",
              "text": "原始性腺起源於胚胎的生殖脊"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "有Y染色體上的睪丸決定因子（TDF）時，髓質發育、皮質退化。巴氏體是女性細胞的特徵；生殖脊是兩性共同的起源，不決定分化方向。",
          "hint": "",
          "feedbackCorrect": "有Y染色體上的睪丸決定因子（TDF）時，髓質發育、皮質退化。巴氏體是女性細胞的特徵；生殖脊是兩性共同的起源，不決定分化方向。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-4-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "沒有睪丸決定因子（TDF）時，原始性腺的哪一部分發育成卵巢？",
          "options": [
            {
              "id": "o0",
              "text": "皮質"
            },
            {
              "id": "o1",
              "text": "髓質"
            },
            {
              "id": "o2",
              "text": "生殖脊外的組織"
            },
            {
              "id": "o3",
              "text": "整個原始性腺都退化"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "女性無TDF時髓質退化、皮質發育成卵巢。",
          "hint": "",
          "feedbackCorrect": "女性無TDF時髓質退化、皮質發育成卵巢。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-4-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L5",
      "title": "生殖管道與外生殖器的分化",
      "summary": "睪固酮支持中腎管、密勒氏管抑制因子（MIF）使副中腎管退化；缺少兩者時副中腎管成女性管道；睪固酮以二氫睪固酮（DHT）作用；外生殖器有同源配對。",
      "items": "睪固酮支持中腎管、密勒氏管抑制因子（MIF）使副中腎管退化；缺少兩者時副中腎管成女性管道；睪固酮以二氫睪固酮（DHT）作用；外生殖器有同源配對。",
      "states": [
        {
          "id": "p1",
          "btnText": "兩套生殖管",
          "img": "figures/sex-differentiation-ducts.svg",
          "ratio": "4 / 3",
          "caption": "胚胎未分化時有兩套生殖管：中腎管（午非氏管）與副中腎管（密勒氏管）。",
          "highlightNums": [
            "1",
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "中腎管",
              "func": "午非氏管"
            },
            {
              "num": "2",
              "name": "副中腎管",
              "func": "密勒氏管"
            },
            {
              "num": "3",
              "name": "附睪、輸精管、精囊",
              "func": "中腎管衍生"
            },
            {
              "num": "4",
              "name": "輸卵管、子宮",
              "func": "副中腎管衍生"
            },
            {
              "num": "5",
              "name": "睪固酮",
              "func": "支持中腎管"
            },
            {
              "num": "6",
              "name": "密勒氏管抑制因子（MIF）",
              "func": "使副中腎管退化"
            },
            {
              "num": "7",
              "name": "陰莖／陰蒂",
              "func": "同源"
            },
            {
              "num": "8",
              "name": "陰囊／大陰唇",
              "func": "同源"
            },
            {
              "num": "9",
              "name": "尿道球腺／前庭大腺",
              "func": "同源"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L5-p1"
        },
        {
          "id": "p2",
          "btnText": "男性的管道",
          "img": "figures/sex-differentiation-ducts.svg",
          "ratio": "4 / 3",
          "caption": "睪固酮 → 支持中腎管形成附睪、輸精管、精囊及射精管\n密勒氏管抑制因子（MIF）→ 使副中腎管退化",
          "highlightNums": [
            "1",
            "3",
            "5",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "中腎管",
              "func": "午非氏管"
            },
            {
              "num": "2",
              "name": "副中腎管",
              "func": "密勒氏管"
            },
            {
              "num": "3",
              "name": "附睪、輸精管、精囊",
              "func": "中腎管衍生"
            },
            {
              "num": "4",
              "name": "輸卵管、子宮",
              "func": "副中腎管衍生"
            },
            {
              "num": "5",
              "name": "睪固酮",
              "func": "支持中腎管"
            },
            {
              "num": "6",
              "name": "密勒氏管抑制因子（MIF）",
              "func": "使副中腎管退化"
            },
            {
              "num": "7",
              "name": "陰莖／陰蒂",
              "func": "同源"
            },
            {
              "num": "8",
              "name": "陰囊／大陰唇",
              "func": "同源"
            },
            {
              "num": "9",
              "name": "尿道球腺／前庭大腺",
              "func": "同源"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L5-p2"
        },
        {
          "id": "p3",
          "btnText": "女性的管道",
          "img": "figures/sex-differentiation-ducts.svg",
          "ratio": "4 / 3",
          "caption": "缺少睪固酮與密勒氏管抑制因子（MIF）\n→ 副中腎管形成輸卵管、子宮及部分陰道",
          "highlightNums": [
            "2",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "中腎管",
              "func": "午非氏管"
            },
            {
              "num": "2",
              "name": "副中腎管",
              "func": "密勒氏管"
            },
            {
              "num": "3",
              "name": "附睪、輸精管、精囊",
              "func": "中腎管衍生"
            },
            {
              "num": "4",
              "name": "輸卵管、子宮",
              "func": "副中腎管衍生"
            },
            {
              "num": "5",
              "name": "睪固酮",
              "func": "支持中腎管"
            },
            {
              "num": "6",
              "name": "密勒氏管抑制因子（MIF）",
              "func": "使副中腎管退化"
            },
            {
              "num": "7",
              "name": "陰莖／陰蒂",
              "func": "同源"
            },
            {
              "num": "8",
              "name": "陰囊／大陰唇",
              "func": "同源"
            },
            {
              "num": "9",
              "name": "尿道球腺／前庭大腺",
              "func": "同源"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L5-p3"
        },
        {
          "id": "p4",
          "btnText": "兩個層次",
          "img": "figures/sex-differentiation-ducts.svg",
          "ratio": "4 / 3",
          "caption": "性腺分化由睪丸決定因子（TDF）決定；管道分化由睪固酮與密勒氏管抑制因子（MIF）決定，兩者是不同層次。",
          "highlightNums": [
            "5",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "中腎管",
              "func": "午非氏管"
            },
            {
              "num": "2",
              "name": "副中腎管",
              "func": "密勒氏管"
            },
            {
              "num": "3",
              "name": "附睪、輸精管、精囊",
              "func": "中腎管衍生"
            },
            {
              "num": "4",
              "name": "輸卵管、子宮",
              "func": "副中腎管衍生"
            },
            {
              "num": "5",
              "name": "睪固酮",
              "func": "支持中腎管"
            },
            {
              "num": "6",
              "name": "密勒氏管抑制因子（MIF）",
              "func": "使副中腎管退化"
            },
            {
              "num": "7",
              "name": "陰莖／陰蒂",
              "func": "同源"
            },
            {
              "num": "8",
              "name": "陰囊／大陰唇",
              "func": "同源"
            },
            {
              "num": "9",
              "name": "尿道球腺／前庭大腺",
              "func": "同源"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L5-p4"
        },
        {
          "id": "p5",
          "btnText": "睪固酮的活化形式",
          "img": "figures/sex-differentiation-ducts.svg",
          "ratio": "4 / 3",
          "caption": "睪固酮在胎兒期與青春期後各有一個分泌高峰；胎兒期與生殖器分化有關。它在標的細胞主要以二氫睪固酮（DHT）形式作用。另一方面，芳香環轉化酶能把雄性激素轉成動情激素。",
          "highlightNums": [
            "5"
          ],
          "legends": [
            {
              "num": "1",
              "name": "中腎管",
              "func": "午非氏管"
            },
            {
              "num": "2",
              "name": "副中腎管",
              "func": "密勒氏管"
            },
            {
              "num": "3",
              "name": "附睪、輸精管、精囊",
              "func": "中腎管衍生"
            },
            {
              "num": "4",
              "name": "輸卵管、子宮",
              "func": "副中腎管衍生"
            },
            {
              "num": "5",
              "name": "睪固酮",
              "func": "支持中腎管"
            },
            {
              "num": "6",
              "name": "密勒氏管抑制因子（MIF）",
              "func": "使副中腎管退化"
            },
            {
              "num": "7",
              "name": "陰莖／陰蒂",
              "func": "同源"
            },
            {
              "num": "8",
              "name": "陰囊／大陰唇",
              "func": "同源"
            },
            {
              "num": "9",
              "name": "尿道球腺／前庭大腺",
              "func": "同源"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L5-p5"
        },
        {
          "id": "p6",
          "btnText": "外生殖器同源",
          "img": "figures/sex-differentiation-ducts.svg",
          "ratio": "4 / 3",
          "caption": "男女外生殖構造有同源配對：\n陰莖 ↔ 陰蒂\n陰囊 ↔ 大陰唇\n尿道球腺 ↔ 前庭大腺\n大陰唇對的是陰囊，不是陰莖。",
          "highlightNums": [
            "7",
            "8",
            "9"
          ],
          "legends": [
            {
              "num": "1",
              "name": "中腎管",
              "func": "午非氏管"
            },
            {
              "num": "2",
              "name": "副中腎管",
              "func": "密勒氏管"
            },
            {
              "num": "3",
              "name": "附睪、輸精管、精囊",
              "func": "中腎管衍生"
            },
            {
              "num": "4",
              "name": "輸卵管、子宮",
              "func": "副中腎管衍生"
            },
            {
              "num": "5",
              "name": "睪固酮",
              "func": "支持中腎管"
            },
            {
              "num": "6",
              "name": "密勒氏管抑制因子（MIF）",
              "func": "使副中腎管退化"
            },
            {
              "num": "7",
              "name": "陰莖／陰蒂",
              "func": "同源"
            },
            {
              "num": "8",
              "name": "陰囊／大陰唇",
              "func": "同源"
            },
            {
              "num": "9",
              "name": "尿道球腺／前庭大腺",
              "func": "同源"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L5-p6"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "使副中腎管退化的是什麼？",
          "options": [
            {
              "id": "o0",
              "text": "密勒氏管抑制因子（MIF）"
            },
            {
              "id": "o1",
              "text": "睪固酮"
            },
            {
              "id": "o2",
              "text": "動情激素"
            },
            {
              "id": "o3",
              "text": "睪丸決定因子（TDF）"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "密勒氏管抑制因子（MIF）使副中腎管退化；睪固酮支持中腎管。",
          "hint": "",
          "feedbackCorrect": "密勒氏管抑制因子（MIF）使副中腎管退化；睪固酮支持中腎管。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-5-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "女性的輸卵管與子宮由哪一套胚胎管道形成？",
          "options": [
            {
              "id": "o0",
              "text": "副中腎管（密勒氏管）"
            },
            {
              "id": "o1",
              "text": "中腎管（午非氏管）"
            },
            {
              "id": "o2",
              "text": "生殖脊"
            },
            {
              "id": "o3",
              "text": "原始性腺的皮質"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "缺少睪固酮與密勒氏管抑制因子（MIF）時，副中腎管形成輸卵管、子宮及部分陰道。",
          "hint": "",
          "feedbackCorrect": "缺少睪固酮與密勒氏管抑制因子（MIF）時，副中腎管形成輸卵管、子宮及部分陰道。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-5-2",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "支持中腎管發育的雄性激素，在標的細胞內主要以哪一種形式發揮作用？",
          "options": [
            {
              "id": "o0",
              "text": "二氫睪固酮（DHT）"
            },
            {
              "id": "o1",
              "text": "動情激素"
            },
            {
              "id": "o2",
              "text": "密勒氏管抑制因子（MIF）"
            },
            {
              "id": "o3",
              "text": "睪丸決定因子（TDF）"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "睪固酮在標的細胞的作用形式主要是二氫睪固酮。",
          "hint": "",
          "feedbackCorrect": "睪固酮在標的細胞的作用形式主要是二氫睪固酮。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-5-3",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "芳香環轉化酶的作用是？",
          "options": [
            {
              "id": "o0",
              "text": "把雄性激素轉成動情激素"
            },
            {
              "id": "o1",
              "text": "把動情激素轉成雄性激素"
            },
            {
              "id": "o2",
              "text": "把睪固酮轉成二氫睪固酮（DHT）"
            },
            {
              "id": "o3",
              "text": "使副中腎管退化"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "芳香環轉化酶能把雄性激素轉成動情激素。",
          "hint": "",
          "feedbackCorrect": "芳香環轉化酶能把雄性激素轉成動情激素。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-5-4",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "與男性陰莖同源的女性構造是？",
          "options": [
            {
              "id": "o0",
              "text": "陰蒂"
            },
            {
              "id": "o1",
              "text": "大陰唇"
            },
            {
              "id": "o2",
              "text": "前庭大腺"
            },
            {
              "id": "o3",
              "text": "陰囊"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "陰莖與陰蒂同源；陰囊與大陰唇同源。",
          "hint": "",
          "feedbackCorrect": "陰莖與陰蒂同源；陰囊與大陰唇同源。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-5-5",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L6",
      "title": "第六關：性染色體數目異常的對照",
      "summary": "XXY有巴氏體、XO沒有；XXX有兩個；巴氏體數目＝X染色體數－1；有無巴氏體不等於外表性別。",
      "items": "XXY有巴氏體、XO沒有；XXX有兩個；巴氏體數目＝X染色體數－1；有無巴氏體不等於外表性別。",
      "states": [
        {
          "id": "p1",
          "btnText": "XXY：克林菲爾特氏症",
          "img": "figures/sex-differentiation-karyotype.svg",
          "ratio": "4 / 3",
          "caption": "克林菲爾特氏症（47,XXY）是男性，細胞具巴氏體。",
          "highlightNums": [
            "5",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "體細胞染色體",
              "func": "一般46條"
            },
            {
              "num": "2",
              "name": "46,XX",
              "func": "典型女性"
            },
            {
              "num": "3",
              "name": "46,XY",
              "func": "典型男性"
            },
            {
              "num": "4",
              "name": "巴氏體",
              "func": "不活化並濃縮的X"
            },
            {
              "num": "5",
              "name": "47,XXY",
              "func": "克林菲爾特氏症"
            },
            {
              "num": "6",
              "name": "45,XO",
              "func": "透納氏症"
            },
            {
              "num": "7",
              "name": "47,XXX",
              "func": "三染色體X"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L6-p1"
        },
        {
          "id": "p2",
          "btnText": "XO：透納氏症",
          "img": "figures/sex-differentiation-karyotype.svg",
          "ratio": "4 / 3",
          "caption": "透納氏症（45,XO）是女性，細胞不具巴氏體。",
          "highlightNums": [
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "體細胞染色體",
              "func": "一般46條"
            },
            {
              "num": "2",
              "name": "46,XX",
              "func": "典型女性"
            },
            {
              "num": "3",
              "name": "46,XY",
              "func": "典型男性"
            },
            {
              "num": "4",
              "name": "巴氏體",
              "func": "不活化並濃縮的X"
            },
            {
              "num": "5",
              "name": "47,XXY",
              "func": "克林菲爾特氏症"
            },
            {
              "num": "6",
              "name": "45,XO",
              "func": "透納氏症"
            },
            {
              "num": "7",
              "name": "47,XXX",
              "func": "三染色體X"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L6-p2"
        },
        {
          "id": "p3",
          "btnText": "XXX：兩個巴氏體",
          "img": "figures/sex-differentiation-karyotype.svg",
          "ratio": "4 / 3",
          "caption": "三染色體X（47,XXX）有2個巴氏體。",
          "highlightNums": [
            "7",
            "4"
          ],
          "legends": [
            {
              "num": "1",
              "name": "體細胞染色體",
              "func": "一般46條"
            },
            {
              "num": "2",
              "name": "46,XX",
              "func": "典型女性"
            },
            {
              "num": "3",
              "name": "46,XY",
              "func": "典型男性"
            },
            {
              "num": "4",
              "name": "巴氏體",
              "func": "不活化並濃縮的X"
            },
            {
              "num": "5",
              "name": "47,XXY",
              "func": "克林菲爾特氏症"
            },
            {
              "num": "6",
              "name": "45,XO",
              "func": "透納氏症"
            },
            {
              "num": "7",
              "name": "47,XXX",
              "func": "三染色體X"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L6-p3"
        },
        {
          "id": "p4",
          "btnText": "巴氏體怎麼算",
          "img": "figures/sex-differentiation-karyotype.svg",
          "ratio": "4 / 3",
          "caption": "比較XX、XXY、XY、XO與XXX，可歸納成「巴氏體數目＝X染色體數－1」。有沒有巴氏體，不等於外表性別。",
          "highlightNums": [
            "2",
            "3",
            "4",
            "5",
            "6",
            "7"
          ],
          "legends": [
            {
              "num": "1",
              "name": "體細胞染色體",
              "func": "一般46條"
            },
            {
              "num": "2",
              "name": "46,XX",
              "func": "典型女性"
            },
            {
              "num": "3",
              "name": "46,XY",
              "func": "典型男性"
            },
            {
              "num": "4",
              "name": "巴氏體",
              "func": "不活化並濃縮的X"
            },
            {
              "num": "5",
              "name": "47,XXY",
              "func": "克林菲爾特氏症"
            },
            {
              "num": "6",
              "name": "45,XO",
              "func": "透納氏症"
            },
            {
              "num": "7",
              "name": "47,XXX",
              "func": "三染色體X"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "sex-differentiation-node-L6-p4"
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "克林菲爾特氏症（47,XXY）患者的一個細胞中，最多可看到幾個巴氏體？",
          "options": [
            {
              "id": "o0",
              "text": "1個"
            },
            {
              "id": "o1",
              "text": "0個"
            },
            {
              "id": "o2",
              "text": "2個"
            },
            {
              "id": "o3",
              "text": "3個"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "巴氏體數目＝X染色體數－1；XXY有兩個X，所以有1個。",
          "hint": "先數X有幾條。",
          "feedbackCorrect": "巴氏體數目＝X染色體數－1；XXY有兩個X，所以有1個。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-6-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "下列哪一種核型的細胞，巴氏體超過一個？",
          "options": [
            {
              "id": "o0",
              "text": "47,XXX"
            },
            {
              "id": "o1",
              "text": "46,XX"
            },
            {
              "id": "o2",
              "text": "45,XO"
            },
            {
              "id": "o3",
              "text": "47,XXY"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "XXX有2個巴氏體；XX與XXY各1個，XO沒有。",
          "hint": "",
          "feedbackCorrect": "XXX有2個巴氏體；XX與XXY各1個，XO沒有。",
          "bankEligible": true,
          "quizImgState": null,
          "id": "sex-differentiation-level-6-2",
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
    "finish": "染色體、性腺與生殖管道的分化串起來了：先由決定因子決定性腺，再由激素決定管道與外生殖器。"
  },
  "ending": {
    "prompt": "重點整理",
    "completeMessage": "性染色體、配子形成與性分化的層次接起來了。",
    "steps": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "初級卵母細胞和次級卵母細胞的染色體套數分別是？",
        "options": [
          {
            "id": "o0",
            "text": "初級雙套、次級單套"
          },
          {
            "id": "o1",
            "text": "初級單套、次級雙套"
          },
          {
            "id": "o2",
            "text": "兩者都是雙套"
          },
          {
            "id": "o3",
            "text": "兩者都是單套"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "初級為雙套，次級為單套染色體。",
        "hint": "",
        "feedbackCorrect": "初級為雙套，次級為單套染色體。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-ending-1",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "午非氏管的另一個名稱是？",
        "options": [
          {
            "id": "o0",
            "text": "中腎管"
          },
          {
            "id": "o1",
            "text": "副中腎管"
          },
          {
            "id": "o2",
            "text": "輸卵管"
          },
          {
            "id": "o3",
            "text": "尿道"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "午非氏管即中腎管，密勒氏管即副中腎管。",
        "hint": "",
        "feedbackCorrect": "午非氏管即中腎管，密勒氏管即副中腎管。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-ending-2",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "原始性腺大約在胚胎第幾週開始明顯分化？",
        "options": [
          {
            "id": "o0",
            "text": "第7–8週"
          },
          {
            "id": "o1",
            "text": "第1–2週"
          },
          {
            "id": "o2",
            "text": "第20週"
          },
          {
            "id": "o3",
            "text": "出生後"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "性腺約第7–8週開始明顯分化。",
        "hint": "",
        "feedbackCorrect": "性腺約第7–8週開始明顯分化。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-ending-3",
        "quizNoFigure": true
      }
    ]
  },
  "truefalse": [
    {
      "id": "sex-differentiation-tf-1",
      "statement": "細胞裡有巴氏體，就代表這個人的外表是女性。",
      "answer": false,
      "feedback": "巴氏體數目＝X染色體數－1；有無巴氏體不等於外表性別。",
      "template": "choice",
      "mode": "single",
      "prompt": "細胞裡有巴氏體，就代表這個人的外表是女性。",
      "feedbackWrong": "巴氏體數目＝X染色體數－1；有無巴氏體不等於外表性別。",
      "feedbackCorrect": "巴氏體數目＝X染色體數－1；有無巴氏體不等於外表性別。",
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
      "id": "sex-differentiation-tf-2",
      "statement": "排卵時，卵母細胞已經完成兩次減數分裂。",
      "answer": false,
      "feedback": "排卵時次級卵母細胞停在中期II，受精時才完成第二次分裂。",
      "template": "choice",
      "mode": "single",
      "prompt": "排卵時，卵母細胞已經完成兩次減數分裂。",
      "feedbackWrong": "排卵時次級卵母細胞停在中期II，受精時才完成第二次分裂。",
      "feedbackCorrect": "排卵時次級卵母細胞停在中期II，受精時才完成第二次分裂。",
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
      "id": "sex-differentiation-tf-3",
      "statement": "性腺分化和生殖管道分化由同一個因子決定。",
      "answer": false,
      "feedback": "性腺分化由睪丸決定因子（TDF）決定；管道分化由睪固酮與密勒氏管抑制因子（MIF）決定。",
      "template": "choice",
      "mode": "single",
      "prompt": "性腺分化和生殖管道分化由同一個因子決定。",
      "feedbackWrong": "性腺分化由睪丸決定因子（TDF）決定；管道分化由睪固酮與密勒氏管抑制因子（MIF）決定。",
      "feedbackCorrect": "性腺分化由睪丸決定因子（TDF）決定；管道分化由睪固酮與密勒氏管抑制因子（MIF）決定。",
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
        "prompt": "典型男性的性染色體組合是？",
        "options": [
          {
            "id": "o0",
            "text": "XY"
          },
          {
            "id": "o1",
            "text": "XX"
          },
          {
            "id": "o2",
            "text": "XO"
          },
          {
            "id": "o3",
            "text": "XXY"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "性染色體典型男性XY、女性XX。",
        "hint": "",
        "feedbackCorrect": "性染色體典型男性XY、女性XX。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-foundation-q01",
        "quizNoFigure": true,
        "revisitLevel": "L1",
        "timeLimit": 40
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "巴氏體是什麼？",
        "options": [
          {
            "id": "o0",
            "text": "不活化並濃縮的X染色體"
          },
          {
            "id": "o1",
            "text": "多出來的Y染色體"
          },
          {
            "id": "o2",
            "text": "一條姊妹染色分體"
          },
          {
            "id": "o3",
            "text": "單套的精細胞"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "女性一個X不活化並濃縮形成巴氏體。",
        "hint": "",
        "feedbackCorrect": "女性一個X不活化並濃縮形成巴氏體。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-foundation-q02",
        "quizNoFigure": true,
        "revisitLevel": "L2",
        "timeLimit": 50
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "一個初級卵母細胞完成減數分裂後，最後得到什麼？",
        "options": [
          {
            "id": "o0",
            "text": "一個卵與極體"
          },
          {
            "id": "o1",
            "text": "四個卵"
          },
          {
            "id": "o2",
            "text": "兩個卵"
          },
          {
            "id": "o3",
            "text": "四個精細胞"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "女性的主要結果是一個卵與極體；男性才是四個精細胞。",
        "hint": "",
        "feedbackCorrect": "女性的主要結果是一個卵與極體；男性才是四個精細胞。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-foundation-q03",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 50
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "男性胚胎的原始性腺，哪一部分發育成睪丸？",
        "options": [
          {
            "id": "o0",
            "text": "髓質"
          },
          {
            "id": "o1",
            "text": "皮質"
          },
          {
            "id": "o2",
            "text": "生殖脊外層"
          },
          {
            "id": "o3",
            "text": "副中腎管"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "睪丸決定因子（TDF）促髓質成睪丸、皮質退化。",
        "hint": "",
        "feedbackCorrect": "睪丸決定因子（TDF）促髓質成睪丸、皮質退化。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-foundation-q04",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "睪固酮支持中腎管形成哪些構造？",
        "options": [
          {
            "id": "o0",
            "text": "附睪、輸精管、精囊、射精管"
          },
          {
            "id": "o1",
            "text": "輸卵管、子宮、部分陰道"
          },
          {
            "id": "o2",
            "text": "卵巢與子宮"
          },
          {
            "id": "o3",
            "text": "陰蒂與大陰唇"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "睪固酮支持中腎管形成附睪、輸精管、精囊及射精管。",
        "hint": "",
        "feedbackCorrect": "睪固酮支持中腎管形成附睪、輸精管、精囊及射精管。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-foundation-q05",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 55
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "透納氏症（45,XO）的細胞有幾個巴氏體？",
        "options": [
          {
            "id": "o0",
            "text": "0個"
          },
          {
            "id": "o1",
            "text": "1個"
          },
          {
            "id": "o2",
            "text": "2個"
          },
          {
            "id": "o3",
            "text": "3個"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "XO只有一條X，不具巴氏體。",
        "hint": "",
        "feedbackCorrect": "XO只有一條X，不具巴氏體。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-foundation-q06",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 40
      }
    ],
    "case": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "一位女性的核型是47,XXX，她的細胞有幾個巴氏體？",
        "options": [
          {
            "id": "o0",
            "text": "2個"
          },
          {
            "id": "o1",
            "text": "1個"
          },
          {
            "id": "o2",
            "text": "0個"
          },
          {
            "id": "o3",
            "text": "3個"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "三染色體X有2個巴氏體（巴氏體數目＝X染色體數－1）。",
        "hint": "",
        "feedbackCorrect": "三染色體X有2個巴氏體（巴氏體數目＝X染色體數－1）。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-case-q01",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "某女性排卵後，這顆次級卵母細胞要完成第二次減數分裂，需要什麼刺激？",
        "options": [
          {
            "id": "o0",
            "text": "受精"
          },
          {
            "id": "o1",
            "text": "極體形成"
          },
          {
            "id": "o2",
            "text": "青春期開始"
          },
          {
            "id": "o3",
            "text": "回到前期I"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "受精刺激才完成第二次分裂。",
        "hint": "",
        "feedbackCorrect": "受精刺激才完成第二次分裂。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-case-q02",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 50
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "某胚胎的Y染色體缺少睪丸決定因子（TDF），原始性腺最可能發育成什麼？",
        "options": [
          {
            "id": "o0",
            "text": "卵巢"
          },
          {
            "id": "o1",
            "text": "睪丸"
          },
          {
            "id": "o2",
            "text": "生殖脊"
          },
          {
            "id": "o3",
            "text": "副中腎管"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "沒有TDF時髓質退化、皮質發育成卵巢。",
        "hint": "",
        "feedbackCorrect": "沒有TDF時髓質退化、皮質發育成卵巢。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-case-q03",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "某藥物抑制芳香環轉化酶，最直接減少的是哪一種激素的合成？",
        "options": [
          {
            "id": "o0",
            "text": "動情激素"
          },
          {
            "id": "o1",
            "text": "睪固酮"
          },
          {
            "id": "o2",
            "text": "二氫睪固酮（DHT）"
          },
          {
            "id": "o3",
            "text": "密勒氏管抑制因子（MIF）"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "芳香環轉化酶把雄性激素轉成動情激素；抑制它，動情激素合成減少。",
        "hint": "",
        "feedbackCorrect": "芳香環轉化酶把雄性激素轉成動情激素；抑制它，動情激素合成減少。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-case-q04",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 55
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "比較胎兒期、青春期前與青春期後，睪固酮的分泌高峰出現在哪些時期？",
        "options": [
          {
            "id": "o0",
            "text": "胎兒期與青春期後"
          },
          {
            "id": "o1",
            "text": "胎兒期與青春期前"
          },
          {
            "id": "o2",
            "text": "青春期前與青春期後"
          },
          {
            "id": "o3",
            "text": "只有青春期後一個時期"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "睪固酮在胎兒期與青春期後各有一個分泌高峰；青春期前不是高峰。",
        "hint": "",
        "feedbackCorrect": "睪固酮在胎兒期與青春期後各有一個分泌高峰；青春期前不是高峰。",
        "bankEligible": true,
        "quizImgState": null,
        "id": "sex-differentiation-case-q05",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 60
      }
    ],
    "passMessage": "兩階段都完成了！",
    "failMessage": "這一題再想一想，回顧後從本階段第一題重新開始。"
  },
  "tracking": {
    "nodeIds": [
      "sex-differentiation-node-L1-text",
      "sex-differentiation-node-L2-p1",
      "sex-differentiation-node-L2-p2",
      "sex-differentiation-node-L2-p3",
      "sex-differentiation-node-L3-p1",
      "sex-differentiation-node-L3-p2",
      "sex-differentiation-node-L3-p3",
      "sex-differentiation-node-L3-p4",
      "sex-differentiation-node-L3-p5",
      "sex-differentiation-node-L4-p1",
      "sex-differentiation-node-L4-p2",
      "sex-differentiation-node-L4-p3",
      "sex-differentiation-node-L5-p1",
      "sex-differentiation-node-L5-p2",
      "sex-differentiation-node-L5-p3",
      "sex-differentiation-node-L5-p4",
      "sex-differentiation-node-L5-p5",
      "sex-differentiation-node-L5-p6",
      "sex-differentiation-node-L6-p1",
      "sex-differentiation-node-L6-p2",
      "sex-differentiation-node-L6-p3",
      "sex-differentiation-node-L6-p4"
    ],
    "questionIds": {
      "levels": {
        "L1": [
          "sex-differentiation-level-1-1",
          "sex-differentiation-level-1-2",
          "sex-differentiation-level-1-3"
        ],
        "L2": [
          "sex-differentiation-level-2-1",
          "sex-differentiation-level-2-2",
          "sex-differentiation-level-2-3"
        ],
        "L3": [
          "sex-differentiation-level-3-1",
          "sex-differentiation-level-3-2",
          "sex-differentiation-level-3-3",
          "sex-differentiation-level-3-4"
        ],
        "L4": [
          "sex-differentiation-level-4-1",
          "sex-differentiation-level-4-2"
        ],
        "L5": [
          "sex-differentiation-level-5-1",
          "sex-differentiation-level-5-2",
          "sex-differentiation-level-5-3",
          "sex-differentiation-level-5-4",
          "sex-differentiation-level-5-5"
        ],
        "L6": [
          "sex-differentiation-level-6-1",
          "sex-differentiation-level-6-2"
        ]
      },
      "ending": [
        "sex-differentiation-ending-1",
        "sex-differentiation-ending-2",
        "sex-differentiation-ending-3"
      ],
      "truefalse": [
        "sex-differentiation-tf-1",
        "sex-differentiation-tf-2",
        "sex-differentiation-tf-3"
      ],
      "foundation": [
        "sex-differentiation-foundation-q01",
        "sex-differentiation-foundation-q02",
        "sex-differentiation-foundation-q03",
        "sex-differentiation-foundation-q04",
        "sex-differentiation-foundation-q05",
        "sex-differentiation-foundation-q06"
      ],
      "case": [
        "sex-differentiation-case-q01",
        "sex-differentiation-case-q02",
        "sex-differentiation-case-q03",
        "sex-differentiation-case-q04",
        "sex-differentiation-case-q05"
      ]
    },
    "nodeTotal": 22,
    "questionTotal": 36
  },
  "quizRetryMode": "revisit"
};
