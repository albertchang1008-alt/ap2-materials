window.MaterialShellContent = {
  "title": "小腸與大腸：構造與運動",
  "slug": "intestines",
  "activityId": "dig-intestines-v1",
  "materialVersion": "intestines-ag1",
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
    "prompt": "食糜離開胃後，會經過小腸與大腸。從管壁、吸收表面到混合與排出，依序完成六關。"
  },
  "levels": [
    {
      "id": "L1",
      "kind": "figure",
      "title": "小腸分段與小大腸對照",
      "summary": "十二指腸、空腸、迴腸依序連接，並對照大腸與直腸位置。",
      "figure": {
        "lesson": "stages/L1/data/lesson.js",
        "stage": "d5-l1-small-intestine"
      }
    },
    {
      "id": "L2",
      "kind": "figure",
      "title": "增加吸收面積的三層設計",
      "summary": "環形皺襞、絨毛與微絨毛由大到小擴大表面積；絨毛內含微血管網與乳糜管。",
      "figure": {
        "lesson": "stages/L2/data/lesson.js",
        "stage": "d5-l2-absorption-surface"
      }
    },
    {
      "id": "L3",
      "kind": "figure",
      "title": "布氏腺與腸道免疫組織",
      "summary": "黏膜肌層分隔黏膜層的腸腺與黏膜下層的十二指腸腺；迴腸另有培氏斑。",
      "figure": {
        "lesson": "stages/L3/data/lesson.js",
        "stage": "d5-l3-glands-immunity"
      }
    },
    {
      "id": "L4",
      "title": "混合、推進與空腹掃蕩",
      "summary": "分節收縮混合，蠕動推進；空腹掃蕩與進食後的混合不同。",
      "items": "分節收縮混合，蠕動推進；空腹掃蕩與進食後的混合不同。",
      "states": [
        {
          "id": "p1",
          "btnText": "分節收縮",
          "img": "figures/intestines-04.svg",
          "ratio": "待定",
          "caption": "分節收縮以各段輪替環狀收縮混合食糜與消化液，不以快速前進為主；頻率每分鐘8–12次，近端比遠端快。",
          "highlightNums": [
            "1"
          ],
          "legends": [
            {
              "num": "1",
              "name": "分節收縮",
              "func": "主要混合食糜"
            },
            {
              "num": "2",
              "name": "蠕動",
              "func": "向末端推進"
            },
            {
              "num": "3",
              "name": "空腹掃蕩",
              "func": "清除殘物與微生物"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "intestines-node-L4-p1",
          "src": [
            "small-intestine-motility#功能 / 機轉",
            "small-intestine-motility#臨床應用"
          ]
        },
        {
          "id": "p2",
          "btnText": "蠕動推進",
          "img": "figures/intestines-04.svg",
          "ratio": "待定",
          "caption": "蠕動波把食糜向末端推進，與分節收縮的混合目的不同。進食後的食糜與反射可增加小腸蠕動，辨認時先看主要功能。",
          "highlightNums": [
            "2"
          ],
          "legends": [
            {
              "num": "1",
              "name": "分節收縮",
              "func": "主要混合食糜"
            },
            {
              "num": "2",
              "name": "蠕動",
              "func": "向末端推進"
            },
            {
              "num": "3",
              "name": "空腹掃蕩",
              "func": "清除殘物與微生物"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "intestines-node-L4-p2",
          "src": [
            "small-intestine-motility#功能 / 機轉",
            "small-intestine-motility#國考重點"
          ]
        },
        {
          "id": "p3",
          "btnText": "空腹掃蕩",
          "img": "figures/intestines-04.svg",
          "ratio": "待定",
          "caption": "空腹排空掃蕩運動由胃向小腸傳遞，引起強烈收縮，可清除平時難排出的殘物與微生物；它與進食後主要混合食糜的分節運動不同。",
          "highlightNums": [
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "分節收縮",
              "func": "主要混合食糜"
            },
            {
              "num": "2",
              "name": "蠕動",
              "func": "向末端推進"
            },
            {
              "num": "3",
              "name": "空腹掃蕩",
              "func": "清除殘物與微生物"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "intestines-node-L4-p3",
          "src": [
            "migrating-myoelectric-complex#定義",
            "migrating-myoelectric-complex#功能 / 機轉",
            "migrating-myoelectric-complex#容易混淆"
          ]
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "主要混合食糜與消化液，而非快速向前推進的是何者？",
          "options": [
            {
              "id": "o0",
              "text": "分節收縮"
            },
            {
              "id": "o1",
              "text": "蠕動的推進作用"
            },
            {
              "id": "o2",
              "text": "排便時外括約肌控制"
            },
            {
              "id": "o3",
              "text": "空腹排空掃蕩運動"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "分節收縮主要混合；蠕動主要向末端推進。",
          "hint": "先判主要目的。",
          "feedbackCorrect": "分節收縮主要混合；蠕動主要向末端推進。",
          "src": [
            "small-intestine-motility#功能 / 機轉"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "intestines-level-4-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "辨認排空掃蕩運動時，哪個條件最重要？",
          "options": [
            {
              "id": "o0",
              "text": "空腹"
            },
            {
              "id": "o1",
              "text": "所有進食後的混合都叫掃蕩"
            },
            {
              "id": "o2",
              "text": "只發生在肛門外括約肌"
            },
            {
              "id": "o3",
              "text": "只表示十二指腸腺分泌"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "空腹是排空掃蕩的辨認條件，與進食後混合不同。",
          "hint": "比較進食後與空腹。",
          "feedbackCorrect": "空腹是排空掃蕩的辨認條件，與進食後混合不同。",
          "src": [
            "migrating-myoelectric-complex#國考重點",
            "migrating-myoelectric-complex#容易混淆"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "intestines-level-4-2",
          "quizNoFigure": true
        }
      ]
    },
    {
      "id": "L5",
      "kind": "figure",
      "title": "大腸分段與迴盲瓣",
      "summary": "迴腸經迴盲瓣入盲腸，依序經升、橫、降、乙狀結腸至直腸與肛管。",
      "figure": {
        "lesson": "stages/L5/data/lesson.js",
        "stage": "d5-l5-large-intestine"
      }
    },
    {
      "id": "L5-features",
      "kind": "figure",
      "title": "大腸外觀特徵",
      "summary": "大腸具結腸帶、結腸袋與腸脂垂，無絨毛。",
      "figure": {
        "lesson": "stages/L5-features/data/lesson.js",
        "stage": "d5-l5b-colon-features"
      }
    },
    {
      "id": "L6",
      "title": "交接與排便反射",
      "summary": "迴盲瓣控制小腸到大腸的交接，直腸牽張啟動排便反射。",
      "items": "迴盲瓣控制小腸到大腸的交接，直腸牽張啟動排便反射。",
      "states": [
        {
          "id": "p1",
          "btnText": "迴盲瓣的方向",
          "img": "figures/intestines-06-tryout.svg",
          "ratio": "待定",
          "caption": "迴盲瓣防止盲腸內容物回流；盲腸牽張會加強括約肌收縮、抑制迴腸蠕動。迴腸刺激則可促蠕動與排空，兩端作用不同。",
          "highlightNums": [
            "1"
          ],
          "legends": [
            {
              "num": "1",
              "name": "迴盲瓣",
              "func": "防盲腸回流"
            },
            {
              "num": "2",
              "name": "胃迴腸反射",
              "func": "促迴腸末端蠕動"
            },
            {
              "num": "3",
              "name": "胃結腸反射",
              "func": "促團塊運動"
            },
            {
              "num": "4",
              "name": "直腸牽張",
              "func": "排便反射起點"
            },
            {
              "num": "5",
              "name": "肛門內括約肌",
              "func": "平滑肌"
            },
            {
              "num": "6",
              "name": "肛門外括約肌",
              "func": "骨骼肌、意識控制"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "intestines-node-L6-p1",
          "src": [
            "ileocecal-valve#定義",
            "ileocecal-valve#功能 / 機轉"
          ]
        },
        {
          "id": "p2",
          "btnText": "胃到腸道的反射",
          "img": "figures/intestines-06-tryout.svg",
          "ratio": "待定",
          "caption": "胃迴腸反射可增加迴腸尾段蠕動，胃結腸反射可促團塊運動。消化道也有中樞反射與局部反射，兩者路徑不相同。",
          "highlightNums": [
            "2",
            "3"
          ],
          "legends": [
            {
              "num": "1",
              "name": "迴盲瓣",
              "func": "防盲腸回流"
            },
            {
              "num": "2",
              "name": "胃迴腸反射",
              "func": "促迴腸末端蠕動"
            },
            {
              "num": "3",
              "name": "胃結腸反射",
              "func": "促團塊運動"
            },
            {
              "num": "4",
              "name": "直腸牽張",
              "func": "排便反射起點"
            },
            {
              "num": "5",
              "name": "肛門內括約肌",
              "func": "平滑肌"
            },
            {
              "num": "6",
              "name": "肛門外括約肌",
              "func": "骨骼肌、意識控制"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "intestines-node-L6-p2",
          "src": [
            "gi-reflexes#臨床應用",
            "gi-reflexes#定義"
          ]
        },
        {
          "id": "p3",
          "btnText": "排便與括約肌",
          "img": "figures/intestines-06-tryout.svg",
          "ratio": "待定",
          "caption": "糞便進入直腸造成牽張，局部腸肌神經叢引發蠕動及內括約肌鬆弛；訊息傳至薦髓，再經骨盆副交感神經加強反應。外括約肌為骨骼肌，可配合意識控制。",
          "highlightNums": [
            "4",
            "5",
            "6"
          ],
          "legends": [
            {
              "num": "1",
              "name": "迴盲瓣",
              "func": "防盲腸回流"
            },
            {
              "num": "2",
              "name": "胃迴腸反射",
              "func": "促迴腸末端蠕動"
            },
            {
              "num": "3",
              "name": "胃結腸反射",
              "func": "促團塊運動"
            },
            {
              "num": "4",
              "name": "直腸牽張",
              "func": "排便反射起點"
            },
            {
              "num": "5",
              "name": "肛門內括約肌",
              "func": "平滑肌"
            },
            {
              "num": "6",
              "name": "肛門外括約肌",
              "func": "骨骼肌、意識控制"
            }
          ],
          "legendMode": "none",
          "legendReason": "編號構造與流程示意；名稱在圖例列。請逐一看圖下按鈕，全部已看後才能開始作答。",
          "focusSource": "pin",
          "focus": null,
          "nodeId": "intestines-node-L6-p3",
          "src": [
            "defecation-reflex#定義",
            "defecation-reflex#功能 / 機轉",
            "defecation-reflex#臨床應用"
          ]
        }
      ],
      "questions": [
        {
          "template": "choice",
          "mode": "single",
          "prompt": "哪一個刺激可啟動排便反射？",
          "options": [
            {
              "id": "o0",
              "text": "糞便進入直腸造成牽張"
            },
            {
              "id": "o1",
              "text": "只有十二指腸接收膽汁"
            },
            {
              "id": "o2",
              "text": "只有絨毛進行吸收"
            },
            {
              "id": "o3",
              "text": "只有空腹時胃向小腸傳波"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "排便反射由直腸牽張啟動。",
          "hint": "找排便反射的起點。",
          "feedbackCorrect": "排便反射由直腸牽張啟動。",
          "src": [
            "defecation-reflex#定義"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "intestines-level-6-1",
          "quizNoFigure": true
        },
        {
          "template": "choice",
          "mode": "single",
          "prompt": "肛門外括約肌的組織與控制配對何者正確？",
          "options": [
            {
              "id": "o0",
              "text": "骨骼肌，可接受意識控制"
            },
            {
              "id": "o1",
              "text": "平滑肌，完全等同內括約肌"
            },
            {
              "id": "o2",
              "text": "腺體，分泌鹼性黏液"
            },
            {
              "id": "o3",
              "text": "絨毛，增加吸收面積"
            }
          ],
          "answer": "o0",
          "feedbackWrong": "外括約肌是骨骼肌，可接受意識控制。",
          "hint": "內外括約肌分開辨認。",
          "feedbackCorrect": "外括約肌是骨骼肌，可接受意識控制。",
          "src": [
            "defecation-reflex#臨床應用"
          ],
          "bankEligible": true,
          "quizImgState": null,
          "id": "intestines-level-6-2",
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
    "finish": "腸道的構造、吸收表面、混合推進與出口控制，已經接成完整路線。"
  },
  "ending": {
    "prompt": "重點整理",
    "steps": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "由外向內排列腸壁，哪一組正確？",
        "options": [
          {
            "id": "o0",
            "text": "最外層→肌肉層→黏膜下層→黏膜"
          },
          {
            "id": "o1",
            "text": "黏膜→肌肉層→最外層→黏膜下層"
          },
          {
            "id": "o2",
            "text": "肌肉層→黏膜→黏膜下層→最外層"
          },
          {
            "id": "o3",
            "text": "最外層→黏膜→肌肉層→黏膜下層"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "由外至內為漿膜或外膜、肌肉層、黏膜下層、黏膜。",
        "hint": "",
        "feedbackCorrect": "由外至內為漿膜或外膜、肌肉層、黏膜下層、黏膜。",
        "src": [
          "gi-wall-layers#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-ending-1",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "派亞氏結區的辨認重點是哪個部位？",
        "options": [
          {
            "id": "o0",
            "text": "迴腸"
          },
          {
            "id": "o1",
            "text": "空腸就是唯一所在"
          },
          {
            "id": "o2",
            "text": "胃底"
          },
          {
            "id": "o3",
            "text": "肛門外括約肌"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "派亞氏結區是迴腸淋巴組織。",
        "hint": "",
        "feedbackCorrect": "派亞氏結區是迴腸淋巴組織。",
        "src": [
          "peyers-patches#定義"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-ending-2",
        "quizNoFigure": true
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "盲腸牽張時，迴盲交接處的反應何者正確？",
        "options": [
          {
            "id": "o0",
            "text": "加強括約肌收縮並抑制迴腸蠕動"
          },
          {
            "id": "o1",
            "text": "一定加快迴腸排空"
          },
          {
            "id": "o2",
            "text": "使盲腸內容物自由回流"
          },
          {
            "id": "o3",
            "text": "使十二指腸腺移到盲腸"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "盲腸牽張加強括約肌收縮並抑制迴腸蠕動。",
        "hint": "",
        "feedbackCorrect": "盲腸牽張加強括約肌收縮並抑制迴腸蠕動。",
        "src": [
          "ileocecal-valve#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-ending-3",
        "quizNoFigure": true
      }
    ],
    "completeMessage": "腸道的構造、吸收表面、混合推進與出口控制，已經接成完整路線。"
  },
  "truefalse": [
    {
      "id": "intestines-tf-1",
      "statement": "大腸沒有絨毛，所以完全沒有吸收能力。",
      "answer": false,
      "feedback": "大腸仍可吸收水分。",
      "template": "choice",
      "mode": "single",
      "prompt": "大腸沒有絨毛，所以完全沒有吸收能力。",
      "feedbackWrong": "大腸仍可吸收水分。",
      "feedbackCorrect": "大腸仍可吸收水分。",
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
      "src": [
        "large-intestine-features#容易混淆"
      ],
      "bankEligible": false
    },
    {
      "id": "intestines-tf-2",
      "statement": "分節收縮與空腹掃蕩是同一種運動。",
      "answer": false,
      "feedback": "分節主要混合食糜，空腹掃蕩清除殘物。",
      "template": "choice",
      "mode": "single",
      "prompt": "分節收縮與空腹掃蕩是同一種運動。",
      "feedbackWrong": "分節主要混合食糜，空腹掃蕩清除殘物。",
      "feedbackCorrect": "分節主要混合食糜，空腹掃蕩清除殘物。",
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
      "src": [
        "small-intestine-motility#容易混淆",
        "migrating-myoelectric-complex#功能 / 機轉"
      ],
      "bankEligible": false
    },
    {
      "id": "intestines-tf-3",
      "statement": "外括約肌是接受意識控制的骨骼肌。",
      "answer": true,
      "feedback": "外括約肌為骨骼肌，與平滑肌內括約肌控制不同。",
      "template": "choice",
      "mode": "single",
      "prompt": "外括約肌是接受意識控制的骨骼肌。",
      "feedbackWrong": "外括約肌為骨骼肌，與平滑肌內括約肌控制不同。",
      "feedbackCorrect": "外括約肌為骨骼肌，與平滑肌內括約肌控制不同。",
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
      "src": [
        "defecation-reflex#臨床應用"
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
        "prompt": "十二指腸接收哪兩類消化液？",
        "options": [
          {
            "id": "o0",
            "text": "膽汁與胰液"
          },
          {
            "id": "o1",
            "text": "只有汗與唾液"
          },
          {
            "id": "o2",
            "text": "只有PRL與ADH"
          },
          {
            "id": "o3",
            "text": "只有胃蛋白酶原與黏液"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "十二指腸接收膽汁與胰液。",
        "hint": "",
        "feedbackCorrect": "答對了！十二指腸接收膽汁與胰液。",
        "src": [
          "small-intestine-segments#臨床應用"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-foundation-q01",
        "quizNoFigure": true,
        "revisitLevel": "L1",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "一般腸壁肌肉層的方向何者正確？",
        "options": [
          {
            "id": "o0",
            "text": "外縱內環"
          },
          {
            "id": "o1",
            "text": "外環內縱"
          },
          {
            "id": "o2",
            "text": "只有斜肌"
          },
          {
            "id": "o3",
            "text": "肌肉層就是黏膜肌層"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "一般肌肉層外縱內環。",
        "hint": "",
        "feedbackCorrect": "答對了！一般肌肉層外縱內環。",
        "src": [
          "gi-wall-layers#國考重點"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-foundation-q02",
        "quizNoFigure": true,
        "revisitLevel": "L2",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "絨毛內的運送構造包含何者？",
        "options": [
          {
            "id": "o0",
            "text": "微血管網與乳糜管"
          },
          {
            "id": "o1",
            "text": "肝門靜脈與膽囊管"
          },
          {
            "id": "o2",
            "text": "只有外分泌導管"
          },
          {
            "id": "o3",
            "text": "肛門內外括約肌"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "絨毛內含微血管網及乳糜管。",
        "hint": "",
        "feedbackCorrect": "答對了！絨毛內含微血管網及乳糜管。",
        "src": [
          "intestinal-villi#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-foundation-q03",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "小腸分節頻率的近遠端差異何者正確？",
        "options": [
          {
            "id": "o0",
            "text": "近端快於遠端"
          },
          {
            "id": "o1",
            "text": "遠端必定快於近端"
          },
          {
            "id": "o2",
            "text": "各段完全一樣"
          },
          {
            "id": "o3",
            "text": "只由肛門外括約肌決定"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "分節頻率每分鐘8–12次，近端快於遠端。",
        "hint": "",
        "feedbackCorrect": "答對了！分節頻率每分鐘8–12次，近端快於遠端。",
        "src": [
          "small-intestine-motility#臨床應用"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-foundation-q04",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "大腸右曲與左曲的位置配對何者正確？",
        "options": [
          {
            "id": "o0",
            "text": "右曲肝下、左曲脾下"
          },
          {
            "id": "o1",
            "text": "右曲脾下、左曲肝下"
          },
          {
            "id": "o2",
            "text": "兩曲都在胃腔內"
          },
          {
            "id": "o3",
            "text": "兩曲都等於闌尾"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "右曲在肝下，左曲在脾下。",
        "hint": "",
        "feedbackCorrect": "答對了！右曲在肝下，左曲在脾下。",
        "src": [
          "large-intestine-segments#國考重點"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-foundation-q05",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 45
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "哪個反射可促大腸團塊運動？",
        "options": [
          {
            "id": "o0",
            "text": "胃結腸反射"
          },
          {
            "id": "o1",
            "text": "只有胃迴腸反射的迴腸作用"
          },
          {
            "id": "o2",
            "text": "僅小腸分節收縮"
          },
          {
            "id": "o3",
            "text": "十二指腸腺分泌本身"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "胃結腸反射可促團塊運動。",
        "hint": "",
        "feedbackCorrect": "答對了！胃結腸反射可促團塊運動。",
        "src": [
          "gi-reflexes#臨床應用"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-foundation-q06",
        "quizNoFigure": true,
        "revisitLevel": "L6",
        "timeLimit": 45
      }
    ],
    "case": [
      {
        "template": "choice",
        "mode": "single",
        "prompt": "讀圖要從外側向腸腔辨認四層，黏膜位於哪個編號？",
        "options": [
          {
            "id": "o0",
            "text": "4"
          },
          {
            "id": "o1",
            "text": "1"
          },
          {
            "id": "o2",
            "text": "2"
          },
          {
            "id": "o3",
            "text": "3"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "圖中最內側4為黏膜。",
        "hint": "",
        "feedbackCorrect": "答對了！圖中最內側4為黏膜。",
        "src": [
          "gi-wall-layers#功能 / 機轉"
        ],
        "bankEligible": false,
        "quizImgState": null,
        "id": "intestines-case-q01",
        "quizFigure": {
          "img": "figures/intestines-caseq01-23-3-native.svg",
          "ratio": "1059 / 622",
          "legendMode": "none"
        },
        "revisitLevel": "L2",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "要辨認中和酸性食糜的十二指腸腺，應在哪一層找？",
        "options": [
          {
            "id": "o0",
            "text": "黏膜下層"
          },
          {
            "id": "o1",
            "text": "漿膜最外側"
          },
          {
            "id": "o2",
            "text": "肛門外括約肌"
          },
          {
            "id": "o3",
            "text": "迴腸淋巴結區"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "十二指腸腺位在黏膜下層，分泌鹼性黏液。",
        "hint": "",
        "feedbackCorrect": "答對了！十二指腸腺位在黏膜下層，分泌鹼性黏液。",
        "src": [
          "brunner-glands#定義",
          "brunner-glands#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-case-q02",
        "quizNoFigure": true,
        "revisitLevel": "L3",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "空腹時，由胃向小腸傳遞的強烈收縮可清除殘物，最符合何者？",
        "options": [
          {
            "id": "o0",
            "text": "排空掃蕩運動"
          },
          {
            "id": "o1",
            "text": "進食後的分節混合"
          },
          {
            "id": "o2",
            "text": "直腸牽張本身"
          },
          {
            "id": "o3",
            "text": "膽囊濃縮作用"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "空腹排空掃蕩可清除平時難排出的殘物及微生物。",
        "hint": "",
        "feedbackCorrect": "答對了！空腹排空掃蕩可清除平時難排出的殘物及微生物。",
        "src": [
          "migrating-myoelectric-complex#定義",
          "migrating-myoelectric-complex#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-case-q03",
        "quizNoFigure": true,
        "revisitLevel": "L4",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "觀察到三條縱向肌帶與袋狀外觀，應先連到哪個器官？",
        "options": [
          {
            "id": "o0",
            "text": "大腸"
          },
          {
            "id": "o1",
            "text": "胃的三層肌肉"
          },
          {
            "id": "o2",
            "text": "十二指腸腺"
          },
          {
            "id": "o3",
            "text": "小腸的微絨毛"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "大腸外縱肌聚成三條結腸帶，收縮形成結腸袋。",
        "hint": "",
        "feedbackCorrect": "答對了！大腸外縱肌聚成三條結腸帶，收縮形成結腸袋。",
        "src": [
          "large-intestine-features#功能 / 機轉"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-case-q04",
        "quizNoFigure": true,
        "revisitLevel": "L5",
        "timeLimit": 60
      },
      {
        "template": "choice",
        "mode": "single",
        "prompt": "直腸牽張已啟動排便反射，還要考慮哪個受意識控制的出口構造？",
        "options": [
          {
            "id": "o0",
            "text": "肛門外括約肌"
          },
          {
            "id": "o1",
            "text": "十二指腸腺"
          },
          {
            "id": "o2",
            "text": "小腸微絨毛"
          },
          {
            "id": "o3",
            "text": "肝門靜脈"
          }
        ],
        "answer": "o0",
        "feedbackWrong": "外括約肌為骨骼肌，接受意識控制，配合鬆弛才便於排便。",
        "hint": "",
        "feedbackCorrect": "答對了！外括約肌為骨骼肌，接受意識控制，配合鬆弛才便於排便。",
        "src": [
          "defecation-reflex#臨床應用"
        ],
        "bankEligible": true,
        "quizImgState": null,
        "id": "intestines-case-q05",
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
      "intestines-node-L1-duodenum",
      "intestines-node-L1-jejunum",
      "intestines-node-L1-ileum",
      "intestines-node-L1-large-intestine",
      "intestines-node-L1-rectum",
      "intestines-node-L2-circular-folds",
      "intestines-node-L2-villi",
      "intestines-node-L2-microvilli",
      "intestines-node-L2-lacteal",
      "intestines-node-L2-goblet-cell",
      "intestines-node-L3-brunner-glands",
      "intestines-node-L3-intestinal-crypt",
      "intestines-node-L3-muscularis-mucosae",
      "intestines-node-L4-p1",
      "intestines-node-L4-p2",
      "intestines-node-L4-p3",
      "intestines-node-L5-ileum",
      "intestines-node-L5-cecum",
      "intestines-node-L5-appendix",
      "intestines-node-L5-ascending-colon",
      "intestines-node-L5-right-colic-flexure",
      "intestines-node-L5-transverse-colon",
      "intestines-node-L5-left-colic-flexure",
      "intestines-node-L5-descending-colon",
      "intestines-node-L5-sigmoid-colon",
      "intestines-node-L5-rectum",
      "intestines-node-L5-anal-canal",
      "intestines-node-L5-features-teniae-coli",
      "intestines-node-L5-features-haustra",
      "intestines-node-L5-features-epiploic-appendages",
      "intestines-node-L6-p1",
      "intestines-node-L6-p2",
      "intestines-node-L6-p3"
    ],
    "questionIds": {
      "levels": {
        "L1": [
          "intestines-level-1-d5-l1-q1",
          "intestines-level-1-d5-l1-q2",
          "intestines-level-1-d5-l1-q3"
        ],
        "L2": [
          "intestines-level-2-d5-l2-q1",
          "intestines-level-2-d5-l2-q2",
          "intestines-level-2-d5-l2-q3",
          "intestines-level-2-d5-l2-q4"
        ],
        "L3": [
          "intestines-level-3-d5-l3-q1",
          "intestines-level-3-d5-l3-q2",
          "intestines-level-3-d5-l3-q3"
        ],
        "L4": [
          "intestines-level-4-1",
          "intestines-level-4-2"
        ],
        "L5": [
          "intestines-level-5-d5-l5-q1",
          "intestines-level-5-d5-l5-q2"
        ],
        "L5-features": [
          "intestines-level-L5-features-d5-l5b-q1",
          "intestines-level-L5-features-d5-l5b-q2"
        ],
        "L6": [
          "intestines-level-6-1",
          "intestines-level-6-2"
        ]
      },
      "ending": [
        "intestines-ending-1",
        "intestines-ending-2",
        "intestines-ending-3"
      ],
      "truefalse": [
        "intestines-tf-1",
        "intestines-tf-2",
        "intestines-tf-3"
      ],
      "foundation": [
        "intestines-foundation-q01",
        "intestines-foundation-q02",
        "intestines-foundation-q03",
        "intestines-foundation-q04",
        "intestines-foundation-q05",
        "intestines-foundation-q06"
      ],
      "case": [
        "intestines-case-q01",
        "intestines-case-q02",
        "intestines-case-q03",
        "intestines-case-q04",
        "intestines-case-q05"
      ]
    },
    "nodeTotal": 33,
    "questionTotal": 35
  }
};
window.LaunchStages = {
  "d5-l1-small-intestine": {
    "url": "stages/L1/index.html",
    "questionPrefix": "intestines-level-1-"
  },
  "d5-l2-absorption-surface": {
    "url": "stages/L2/index.html",
    "questionPrefix": "intestines-level-2-"
  },
  "d5-l3-glands-immunity": {
    "url": "stages/L3/index.html",
    "questionPrefix": "intestines-level-3-"
  },
  "d5-l5-large-intestine": {
    "url": "stages/L5/index.html",
    "questionPrefix": "intestines-level-5-"
  },
  "d5-l5b-colon-features": {
    "url": "stages/L5-features/index.html",
    "questionPrefix": "intestines-level-L5-features-"
  }
};
