/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-15T0041__yemen-202612150041.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-15T00:41:43+00:00",
   "window": {
    "from": "2026-12-14T00:41:43+00:00",
    "to": "2026-12-15T00:41:43+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612150041"
   },
   "summary": "הלחימה בין החות'ים לבין הקואליציה בהובלת סעודיה וממשלת תימן מתעצמת, תוך חילופי מהלומות חוצי-גבולות שכוללים שיגורי טילים בליסטיים וכטב\"מים אל עבר ריאד ואיומים על נמל ג'דה. במקביל, הקרבות הקרקעיים והתקיפות האוויריות בתוך תימן ממוקדים סביב מחוז והעיר תעז וכן בצפון המדינה. מנהיגות סעודיה נמנעה מהשתתפות פיזית בפסגה בין-לאומית כדי להתמקד בניהול המערכה, וקוראת במקביל להגנה רב-לאומית על נתיבי הסחר הימיים.",
   "fronts": [
    {
     "name": "חזית הגבול והעורף הסעודי",
     "status": "הסלמה מתמשכת עם שיגורי טילים וכטב\"מים לעבר ריאד ואזהרות מפני תקיפת נמלים"
    },
    {
     "name": "חזית תעז",
     "status": "קרבות קרקעיים אינטנסיביים, מצור והפצצות אוויריות והפגזות ארטילריות"
    },
    {
     "name": "הזירה הימית (באב אל-מנדב)",
     "status": "איומים ביטחוניים מוגברים וקריאות להבטחת חופש השיט"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12150041-01",
     "title": "סיכול ויירוט טיל בליסטי שנורה לעבר ריאד",
     "summary": "הקואליציה הודיעה על יירוט והשמדת טיל בליסטי ששיגרו החות'ים לעבר העיר ריאד.",
     "axis": "סעודיה - תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T00:39:31+00:00",
     "last_update_at": "2026-12-15T00:39:31+00:00",
     "what_is_not_verified": "פרטי היירוט המדויקים ומיקום הנפילה אינם מפורטים מעבר להודעת הקואליציה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157742",
       "published_at": "2026-12-15T00:39:31+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12150041-02",
     "title": "יירוט כלי טיס בלתי מאויש ששוגר לעבר אתר אזרחי בריאד",
     "summary": "הקואליציה סיכלה מתקפת כטב\"ם חות'י שכוונה נגד אתר אזרחי בריאד. במקביל נשמע פיצוץ ונראה עשן באזור מגדל אל-פייסליה.",
     "axis": "סעודיה - תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T06:10:48+00:00",
     "last_update_at": "2026-12-14T18:16:23+00:00",
     "what_is_not_verified": "סיבת העשן ליד מגדל אל-פייסליה וזהות האתר האזרחי המדויק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_0956171f2216c610",
       "url": "https://www.newarab.com/news/houthis-target-riyadh-landmark-issue-warnings-jeddah-port",
       "published_at": "2026-12-14T18:16:23+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_0956171f2216c610",
       "url": "https://www.sabanew.net/viewstory/157729",
       "published_at": "2026-12-14T16:33:45+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_0956171f2216c610",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-thwarted-houthi-attempt-hit-civilian-object",
       "published_at": "2026-12-14T15:21:36+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_0956171f2216c610",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/smoke-rises-near-riyadh-tower-after-blast-heard-afp-correspondent",
       "published_at": "2026-12-14T15:03:21+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "fh_0956171f2216c610",
       "url": "https://www.france24.com/en/middle-east/20261214-live-iran-has-targeted-us-drone-communication-centre-in-kuwait-guards-say",
       "published_at": "2026-12-14T06:10:48+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12150041-03",
     "title": "אזהרת החות'ים לפינוי נמל ג'דה בתגובה לתקיפה בראס עיסא",
     "summary": "החות'ים פרסמו אזהרת פינוי לנמל ג'דה בסעודיה והגדירו אותו כמטרה לגיטימית בעקבות תקיפת נמל ראס עיסא בתימן על ידי סעודיה.",
     "axis": "סעודיה - תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T18:16:23+00:00",
     "last_update_at": "2026-12-14T18:16:23+00:00",
     "what_is_not_verified": "האם בוצעו תקיפות בפועל בנמל ג'דה בעקבות האזהרה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-target-riyadh-landmark-issue-warnings-jeddah-port",
       "published_at": "2026-12-14T18:16:23+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'דה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      },
      {
       "name": "ראס עיסא, תימן",
       "lat": 15.1885,
       "lon": 42.6625
      }
     ]
    },
    {
     "id": "YEMEN-12150041-04",
     "title": "קרבות ותקיפות אוויריות מוגברות במחוז תעז",
     "summary": "קרבות עזים מתנהלים בין כוחות הממשלה הנתמכים על ידי סעודיה לבין החות'ים באזור תעז, לצד תקיפות אוויריות של הקואליציה ממערב וממזרח לעיר.",
     "axis": "פנים-תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T07:25:26+00:00",
     "last_update_at": "2026-12-14T20:17:31+00:00",
     "what_is_not_verified": "היקף הנפגעים המדויק בכל הצדדים בעיר תעז",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/14/yemen-coalition-launches-dozens-of-attacks-on-houthis-along-taiz-front?traffic_source=rss",
       "published_at": "2026-12-14T20:17:31+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-target-riyadh-landmark-issue-warnings-jeddah-port",
       "published_at": "2026-12-14T18:16:23+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-backed-yemeni-government-says-it-struck-houthi-positions-west-taiz",
       "published_at": "2026-12-14T15:54:57+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/after-iran-hits-kuwait-trump-warns-will-finish-war",
       "published_at": "2026-12-14T07:25:26+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    },
    {
     "id": "YEMEN-12150041-05",
     "title": "הפגזת החות'ים בתעז שגרמה למותן של נשים ופציעת אזרחים",
     "summary": "שתי נשים נהרגו וחמישה אזרחים ובהם ילדים נפצעו בעקבות הפגזה של החות'ים בעיר תעז.",
     "axis": "פנים-תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T14:15:48+00:00",
     "last_update_at": "2026-12-14T14:15:48+00:00",
     "what_is_not_verified": "אין אימות בלתי תלוי להודעת סוכנות הידיעות בתימן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157721",
       "published_at": "2026-12-14T14:15:48+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    },
    {
     "id": "YEMEN-12150041-06",
     "title": "מבצעים צבאיים נגד החות'ים ופגיעה בפעילים",
     "summary": "הצבא התימני ביצע מעל אלף פעולות נגד יעדי חות'ים ונטרל מאות פעילים ומפקדים של הארגון.",
     "axis": "פנים-תימן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T16:13:52+00:00",
     "last_update_at": "2026-12-14T16:13:52+00:00",
     "what_is_not_verified": "מספרי הנפגעים וההיקף מבוססים על הודעת צבא תימן בלבד ללא אימות חיצוני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157728",
       "published_at": "2026-12-14T16:13:52+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12150041-07",
     "title": "דיווחים על שימוש בחימוש בריטי בתקיפת מתקן כליאה בצעדה",
     "summary": "ממצאים מזירת תקיפה אווירית של הקואליציה בראשות סעודיה על מתקן מעצר בצעדה מצביעים על שימוש אפשרי במערכת הנחיה בריטית מסוג פייבוויי 4, באירוע שבו נהרגו עשרות אנשים.",
     "axis": "פנים-תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T05:00:25+00:00",
     "last_update_at": "2026-12-15T00:33:48+00:00",
     "what_is_not_verified": "אימות עצמאי מלא של זהות החימוש והאחריות המשפטית של יצרנית הנשק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/15/houthis-claim-dozens-killed-in-saudi-led-strike-on-prison?traffic_source=rss",
       "published_at": "2026-12-15T00:33:48+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/uk-made-munition-apparently-used-saudi-airstrike-killed-57-yemen",
       "published_at": "2026-12-14T14:43:43+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/14/uk-made-munition-apparently-used-in-deadly-saudi-airstrike-on-yemen",
       "published_at": "2026-12-14T05:00:25+00:00"
      }
     ],
     "places": [
      {
       "name": "צעדה, תימן",
       "lat": 16.9409,
       "lon": 43.763
      }
     ]
    },
    {
     "id": "YEMEN-12150041-08",
     "title": "קריאת יורש העצר הסעודי להגנה על נתיבי השיט במצר באב אל-מנדב",
     "summary": "בנאומו בפסגת מנהיגי הכלכלות קרא מוחמד בן סלמאן לקהילה הבינלאומית להבטיח את חופש השיט ואבטחת המעברים הימיים, בייחוד מצר באב אל-מנדב ומצר הורמוז, לנוכח איומי החות'ים.",
     "axis": "הים האדום ומצרי באב אל-מנדב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T17:12:35+00:00",
     "last_update_at": "2026-12-14T19:24:55+00:00",
     "what_is_not_verified": "מהות הצעדים המבצעיים שיינקטו בפועל על ידי המדינות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/saudi-crown-prince-urges-g20-secure-key-shipping-lanes-houthi-threats-mount",
       "published_at": "2026-12-14T19:24:55+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50470",
       "published_at": "2026-12-14T18:32:33+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-crown-prince-urges-freedom-navigation-g20",
       "published_at": "2026-12-14T17:12:35+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "היקף הנפגעים המדויק בתקיפת מתקן המעצר בצעדה וטענות החות'ים לגבי הרוגים מקרב מועמדים לעסקת חילופי שבויים",
    "היעד המדויק וסיבת הפיצוץ והעשן שנצפו בסמוך למגדל אל-פייסליה בריאד",
    "נתוני צבא תימן בדבר חיסול 263 פעילים ומפקדים של החות'ים"
   ],
   "map": {
    "confidence": "low",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3221,
     "unit": "ILS",
     "change_pct": 0.03,
     "source_id": "src_ecb",
     "as_of": "2026-12-14T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "פגיעה בנמלים ומתקנים בסעודיה בתגובה לתקיפות של הקואליציה בנמלי תימן כמו ראס עיסא"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי וביטחוני על מנהיגות סעודיה כדי להרתיע מתקיפות אוויריות ולשבש את השגרה בעורף הסעודי"
     ],
     "forecast": [
      "המשך ניסיונות שיגור של טילים וכלי טיס בלתי מאוישים לעבר יעדים עירוניים ותשתיות בסעודיה"
     ]
    },
    {
     "actor": "סעודיה והקואליציה",
     "declared": [
      "הגנה על ביטחון הממלכה, סיכול איומים אוויריים והבטחת חופש השיט במצרי באב אל-מנדב"
     ],
     "inferred": [
      "בלימת התעצמות החות'ים תוך ניסיון לרתום את הקהילה הבינלאומית וארצות הברית לאבטחת המרחב הימי והיבblock היכולות החות'יות"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות בתימן לצד מאמצים דיפלומטיים להרחבת המעורבות הבינלאומית במיצרי השיט"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/15/houthis-claim-dozens-killed-in-saudi-led-strike-on-prison?traffic_source=rss",
     "accessed_at": "2026-12-15T00:41:43+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/saudi-crown-prince-urges-g20-secure-key-shipping-lanes-houthi-threats-mount",
     "accessed_at": "2026-12-15T00:41:43+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261214-live-iran-has-targeted-us-drone-communication-centre-in-kuwait-guards-say",
     "accessed_at": "2026-12-15T00:41:43+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/14/uk-made-munition-apparently-used-in-deadly-saudi-airstrike-on-yemen",
     "accessed_at": "2026-12-15T00:41:43+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-crown-prince-urges-freedom-navigation-g20",
     "accessed_at": "2026-12-15T00:41:43+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/after-iran-hits-kuwait-trump-warns-will-finish-war",
     "accessed_at": "2026-12-15T00:41:43+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157728",
     "accessed_at": "2026-12-15T00:41:43+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50470",
     "accessed_at": "2026-12-15T00:41:43+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-14T11:02:15+00:00",
  "changes": {
   "YEMEN-12150041-01": {
    "kind": "new"
   },
   "YEMEN-12150041-02": {
    "kind": "possible",
    "prev": "פגיעות טילים של החות'ים בגורדי שחקים ואיומי טילים בריאד",
    "score": 0.633
   },
   "YEMEN-12150041-03": {
    "kind": "new"
   },
   "YEMEN-12150041-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מבצע צבאי נרחב ותקיפות אוויריות נגד עמדות החות'ים",
    "score": 0.817
   },
   "YEMEN-12150041-05": {
    "kind": "possible",
    "prev": "הסלמת הלחימה והפגזות בעיר תעז",
    "score": 0.633
   },
   "YEMEN-12150041-06": {
    "kind": "new"
   },
   "YEMEN-12150041-07": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "תקיפה אווירית סעודית על מתקן מעצר במחוז צעדה",
    "score": 1.0
   },
   "YEMEN-12150041-08": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "ביטול נסיעת יורש העצר הסעודי בשל איום מתקפות החות'ים",
    "score": 0.65
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-14T1449__iran-202612141449.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-14T14:49:18+00:00",
   "window": {
    "from": "2026-12-13T14:49:18+00:00",
    "to": "2026-12-14T14:49:18+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612141449"
   },
   "summary": "העימות הצבאי בין איראן לארה\"ב ובעלות בריתה מתרחב וכולל תקיפות הדדיות על בסיסים צבאיים במפרץ ופגיעה במכליות נפט באמצעות מוקשים ימיים במצר הורמוז. טהרן מגבירה את הלחץ הישיר על תשתיות צבאיות אמריקאיות בכווית ומאיימת על בסיסים נוספים, בעוד במערב מוטלות סנקציות וגובר הדיון על המשך המימון והתקיפות הישראליות והאמריקאיות. מדינות המפרץ ניצבות בתווך, סופגות פגיעות ומגנות את הפעולות האיראניות בשטחן תוך ניסיונות למנוע הידרדרות אזורית כוללת.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ הפרסי",
     "status": "הסלמה מתמשכת הכוללת מיקוש ימי, פגיעה במכליות נפט ותקיפות כטב\"מים וטילים לעבר בסיס חיל אוויר בכווית"
    },
    {
     "name": "הזירה המדינית והצבאית מול ארה\"ב וישראל",
     "status": "מתיחות גבוהה על רקע כוונות להמשך פעולות התקפיות, דיוני תקציב מלחמה בארה\"ב ואיומים איראניים על בסיסים במזרח התיכון"
    },
    {
     "name": "הזירה הדיפלומטית והסנקציות הבינלאומיות",
     "status": "הטלת סנקציות מצד האיחוד האירופי על רקע מתקפות סייבר וצעדי חרם דיפלומטיים איראניים נגד אזרבייג'ן בשל קשריה עם ישראל"
    }
   ],
   "events": [
    {
     "id": "IRAN-12141449-01",
     "title": "מתקפת כטב\"מים וטילים של משמרות המהפכה לעבר בסיס חיל האוויר עלי א-סאלם בכווית",
     "summary": "משמרות המהפכה של איראן שיגרו כטב\"מים וטילים לעבר מרכז שליטה והכוונה אמריקאי בבסיס עלי א-סאלם בכווית בטענה כי שימש לפעילות כטב\"מים ולסיוע בהברחת נפט, ובתגובה לתקיפה אווירית אמריקאית-ישראלית כושלת באי הנגאם. כווית וקטאר גינו בחריפות את הפגיעה והגדירו אותה כהפרת ריבונות והסלמה מסוכנת.",
     "axis": "איראן - המפרץ וארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T07:00:21+00:00",
     "last_update_at": "2026-12-14T12:17:58+00:00",
     "what_is_not_verified": "היקף הנזק המדויק למרכז התקשורת בבסיס וטענת משמרות המהפכה על תקיפה מוקדמת באי הנגאם לא אומתו על ידי מקור עצמאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_b22f35607cd01164",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/qatar-condemns-iranian-attack-kuwait",
       "published_at": "2026-12-14T12:17:58+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_b22f35607cd01164",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/kuwait-condemns-iranian-attack-targeting-us-base",
       "published_at": "2026-12-14T11:23:45+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_b22f35607cd01164",
       "url": "https://www.aljazeera.com/news/2026/12/14/why-has-iran-struck-kuwaits-airbase-again?traffic_source=rss",
       "published_at": "2026-12-14T10:38:50+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_b22f35607cd01164",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/14/kuwait-condemns-iranian-drone-and-missile-attacks-as-flagrant?traffic_source=rss",
       "published_at": "2026-12-14T09:06:21+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "fh_b22f35607cd01164",
       "url": "https://t.me/lelotsenzura/95344",
       "published_at": "2026-12-14T08:37:51+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_b22f35607cd01164",
       "url": "https://t.me/abualiexpress/135235",
       "published_at": "2026-12-14T07:00:21+00:00"
      }
     ],
     "places": [
      {
       "name": "בסיס חיל האוויר עלי א-סאלם, כווית",
       "lat": 29.3498,
       "lon": 47.5202
      },
      {
       "name": "האי הנגאם, איראן",
       "lat": 26.6485,
       "lon": 55.8831
      }
     ]
    },
    {
     "id": "IRAN-12141449-02",
     "title": "מכליות נפט עלו באש במזרח מצר הורמוז עקב פגיעה במוקשים ימיים",
     "summary": "חיל הים האיראני דיווח כי ארבע מכליות נפט עלו באש במזרח מצר הורמוז לאחר שפגעו במוקשים ימיים, וציין כי אחת מהן כיבתה מערכות זיהוי. איראן הודיעה כי המצר נותר ממוקש וסגור בפני כלי שיט המפרים את הגבלותיה, בניגוד להודעות פיקוד המרכז האמריקאי.",
     "axis": "מצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T22:44:42+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T22:44:42+00:00",
     "last_update_at": "2026-12-14T11:46:32+00:00",
     "what_is_not_verified": "מספר המכליות שנפגעו בפועל והיקף סגירת המצר בפועל אינם מאומתים באופן עצמאי על רקע טענות סותרות בין ארה\"ב לאיראן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_77f674f422f8ed3c",
       "url": "https://www.al-monitor.com/originals/2026/12/four-tankers-ablaze-strait-hormuz-iran-says-blaming-mines",
       "published_at": "2026-12-14T11:46:32+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_77f674f422f8ed3c",
       "url": "https://en.irna.ir/news/86349646/Another-offending-tanker-catches-fire-in-Strait-of-Hormuz-Iranian",
       "published_at": "2026-12-14T11:38:56+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "fh_77f674f422f8ed3c",
       "url": "https://www.iranintl.com/en/202612135631",
       "published_at": "2026-12-13T22:44:42+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12141449-03",
     "title": "האיחוד האירופי הטיל סנקציות על גורמים הקשורים למשמרות המהפכה עקב מתקפת סייבר",
     "summary": "האיחוד האירופי אישר סנקציות נגד שלושה אזרחים איראנים וישות אחת המקושרים למשמרות המהפכה, בעקבות תקיפת סייבר שפגעה במקררים ומקפיאים מסחריים ברשתות סופרמרקטים בצרפת.",
     "axis": "איראן - המערב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T11:46:32+00:00",
     "last_update_at": "2026-12-14T11:46:32+00:00",
     "what_is_not_verified": "מידת מעורבותם הישירה של האישים המותקפים לא אומתה מעבר להודעת האיחוד האירופי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/eu-adopts-sanctions-against-iran-over-french-supermarket-cyber-attack",
       "published_at": "2026-12-14T11:46:32+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12141449-04",
     "title": "איראן אסרה על כניסת אזרחים מאזרבייג'ן בשל קשרים ושיתוף פעולה עם ישראל",
     "summary": "משרד החוץ בטהראן הודיע על איסור כניסה למדינה של שורת אזרחים מאזרבייג'ן, בהם חברי פרלמנט ונציגי תקשורת, בטענה של שיתוף פעולה עם ישראל ופעילות עוינת נגד איראן.",
     "axis": "איראן - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T04:17:36+00:00",
     "last_update_at": "2026-12-14T09:08:37+00:00",
     "what_is_not_verified": "שמות האזרחים והמספר המדויק של הנכללים ברשימה האיראנית לא פורסמו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/s1yqnmtxxe",
       "published_at": "2026-12-14T09:08:37+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50460",
       "published_at": "2026-12-14T04:17:36+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12141449-05",
     "title": "איומים איראניים בתגובה על שימוש אמריקאי בבסיס חיל האוויר בירדן",
     "summary": "כלי תקשורת המזוהים עם משמרות המהפכה פרסמו אזהרה מפני פגיעה בריבונות האווירית האיראנית, על רקע יירוט כטב\"ם אמריקאי מדגם אם-קיו 9 מדרום לבושהר, שהמריא לפי הדיווח מבסיס חיל האוויר מוופק א-סלטי בירדן, והדגישו את זכותה של איראן להגיב.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T15:49:14+00:00",
     "last_update_at": "2026-12-13T15:49:14+00:00",
     "what_is_not_verified": "טענת הפלת הכטב\"ם ומסלול הטיסה מבסיס ירדני לא אומתו על ידי גורמי צבא אמריקאיים או ירדניים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135219",
       "published_at": "2026-12-13T15:49:14+00:00"
      }
     ],
     "places": [
      {
       "name": "בסיס חיל האוויר מוופק א-סלטי, ירדן",
       "lat": 31.8205,
       "lon": 36.7794
      },
      {
       "name": "בושהר, איראן",
       "lat": 28.9311,
       "lon": 50.8458
      }
     ]
    },
    {
     "id": "IRAN-12141449-06",
     "title": "הנשיא טראמפ איים להטיל וטו על חוק תקציב ההגנה אם יגביל את המלחמה באיראן",
     "summary": "דונלד טראמפ הודיע כי ישקול להטיל וטו על חוק תקציב ההגנה בהיקף של יותר מטריליון דולר אם יכלול הגבלות על השימוש בכספים לניהול המלחמה מול איראן. במקביל התייחס טראמפ לחופש הפעולה של ישראל בחידוש התקיפות ולפגישה מתוכננת עם ראש הממשלה הנכנס גדי איזנקוט.",
     "axis": "ארה\"ב - ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T21:07:59+00:00",
     "last_update_at": "2026-12-14T06:41:20+00:00",
     "what_is_not_verified": "מועד הפגישה הסופי וההחלטות המבצעיות שיתקבלו אינם מאומתים מעבר להצהרות ראשוניות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135233",
       "published_at": "2026-12-14T06:41:20+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/trump-says-he-may-veto-defense-spending-bill-if-it-restricts-military-action-iran",
       "published_at": "2026-12-14T02:46:29+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612136149",
       "published_at": "2026-12-13T23:42:56+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-eisenkot-meet-us-next-week",
       "published_at": "2026-12-13T22:00:22+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261213-israel-s-eisenkot-expected-to-meet-trump-in-florida-later-this-month",
       "published_at": "2026-12-13T21:07:59+00:00"
      }
     ],
     "places": [
      {
       "name": "דוראל, פלורידה, ארה\"ב",
       "lat": 25.8195,
       "lon": -80.3553
      },
      {
       "name": "מאר-א-לאגו, פלורידה, ארה\"ב",
       "lat": 26.677,
       "lon": -80.0379
      }
     ]
    }
   ],
   "not_verified": [
    "טענת משמרות המהפכה על תקיפה אווירית אמריקאית-ישראלית באי הנגאם",
    "טענת חיל הים האיראני בדבר השמדת או פגיעה בארבע מכליות נפט באמצעות מוקשים במצר הורמוז",
    "היקף הנזק הממשי במרכז התקשורת בבסיס עלי א-סאלם בכווית",
    "טענת איראן בדבר הפלת כטב\"ם אמריקאי מדגם אם-קיו 9 שהמריא מירדן מדרום לבושהר",
    "טענת בן גביר על ניסיונות איראניים ספציפיים לפגוע בישראל בימים האחרונים"
   ],
   "map": {
    "confidence": "medium",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3212,
     "unit": "ILS",
     "change_pct": 1.17,
     "source_id": "src_ecb",
     "as_of": "2026-12-11T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "הגנה עצמית לגיטימית ותגובה מידתית על תוקפנות אווירית ועל הפרת המרחב האווירי",
      "אכיפת הגבלות שיט וסגירת מצר הורמוז לכלי שיט מפרים",
      "הבטחת ביטחון המפרץ הפרסי באמצעות שיתוף פעולה אזורי בלבד וללא התערבות זרה"
     ],
     "inferred": [
      "שיבוש פעילות כוחות ארה\"ב במפרץ ופגיעה ביכולות איסוף המודיעין והכוונת הכטב\"מים מבסיסים במדינות שכנות",
      "הפעלת לחץ כלכלי עולמי באמצעות פגיעה בנתיבי הובלת הנפט כדי להרתיע מתקיפות בשטחה"
     ],
     "forecast": [
      "המשך שימוש במוקשים ימיים ובמתקפות כטב\"מים ממוקדות נגד יעדים צבאיים אמריקאיים במפרץ במקרה של תקיפות נוספות"
     ]
    },
    {
     "actor": "ארה\"ב",
     "declared": [
      "המשך מימון וניהול פעולות המלחמה נגד איראן ללא הגבלות חקיקה",
      "קידום נורמליזציה אזורית והסכמי אברהם תוך פתרון הסוגיה האיראנית"
     ],
     "inferred": [
      "שימור חופש השיט במצר הורמוז ואי הכרה בהגבלות השיט האיראניות",
      "תיאום מהלכים צבאיים ומדיניים מול ההנהגה החדשה בישראל להמשך הלחץ על טהראן"
     ],
     "forecast": [
      "חיזוק ההגנה על בסיסים אמריקאיים באזור ובאירופה והמשך פעילות אווירית במפרץ חרף איומי התגובה"
     ]
    },
    {
     "actor": "מדינות המפרץ (כווית וקטאר)",
     "declared": [
      "שמירה על ריבונות המדינות ושלמות שטחן מפני תוקפנות איראנית",
      "העדפת פתרונות דיפלומטיים והידברות כדי למנוע הידרדרות והסלמה אזורית"
     ],
     "inferred": [
      "מניעת הפיכת שטחן לזירת עימות ישירה בין וושינגטון לטהראן תוך הגנה על מתקנים משותפים",
      "דרישה לערבויות ביטחון להגנה מפני חדירות כטב\"מים וטילים"
     ],
     "forecast": [
      "המשך פעילות דיפלומטית לבלימת פגיעה בנתיבי הנפט ובבסיסים מקומיים לצד גינויים פומביים של פעולות איראן"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/14/kuwait-condemns-iranian-drone-and-missile-attacks-as-flagrant?traffic_source=rss",
     "accessed_at": "2026-12-14T14:49:18+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/trump-says-he-may-veto-defense-spending-bill-if-it-restricts-military-action-iran",
     "accessed_at": "2026-12-14T14:49:18+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261213-israel-s-eisenkot-expected-to-meet-trump-in-florida-later-this-month",
     "accessed_at": "2026-12-14T14:49:18+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612136149",
     "accessed_at": "2026-12-14T14:49:18+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86349646/Another-offending-tanker-catches-fire-in-Strait-of-Hormuz-Iranian",
     "accessed_at": "2026-12-14T14:49:18+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-eisenkot-meet-us-next-week",
     "accessed_at": "2026-12-14T14:49:18+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135233",
     "accessed_at": "2026-12-14T14:49:18+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50460",
     "accessed_at": "2026-12-14T14:49:18+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95344",
     "accessed_at": "2026-12-14T14:49:18+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/s1yqnmtxxe",
     "accessed_at": "2026-12-14T14:49:18+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-14T00:40:24+00:00",
  "changes": {
   "IRAN-12141449-01": {
    "kind": "new"
   },
   "IRAN-12141449-02": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "טענות סותרות על פגיעת מוקשים ימיים במכליות נפט במצר הורמוז",
    "score": 1.0
   },
   "IRAN-12141449-03": {
    "kind": "new"
   },
   "IRAN-12141449-04": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "סנקציות איראניות על אזרחי אזרבייג'ן עקב טענות לשיתוף פעולה עם ישראל",
    "score": 0.65
   },
   "IRAN-12141449-05": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "איום איראני בתגובה על טיסות כטב\"מים אמריקאיים מבסיס בירדן",
    "score": 1.0
   },
   "IRAN-12141449-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגישה מתוכננת בין נשיא ארה\"ב טראמפ לראש ממשלת ישראל איזנקוט",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-15T0040__ukraine-202612150040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-15T00:40:35+00:00",
   "window": {
    "from": "2026-12-14T00:40:35+00:00",
    "to": "2026-12-15T00:40:35+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612150040"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה מלווה במאמצים דיפלומטיים סביב פסגת ה-G20 במיאמי, שבה נרשם עימות בין מנהיגי המערב לנשיא רוסיה שהציב תנאים חדשים להסדר שלום. במקביל הוכרז על מתווה הפסקות אש זמניות לתקופת החגים, בעוד בשטח ובמרחב הקיברנטי נמשכות פעולות איבה, מעצרי ריגול ומתקפות סייבר הדדיות. בזירה המדינית נמשכת מתיחות רבה סביב שאלת הלגיטימיות של ההנהגה בקייב והמשך הסיוע האירופי.",
   "fronts": [
    {
     "name": "החזית הדיפלומטית בפסגת ה-G20",
     "status": "חילוקי דעות עמוקים בין מנהיגי המערב לנשיא רוסיה סביב המלחמה ותנאי המשא ומתן"
    },
    {
     "name": "גזרת זפוריז'יה",
     "status": "חיכוך מבצעי וקרב גרסאות תעמולתי סביב שליטה ונוכחות במבואות העיר"
    },
    {
     "name": "זירת הסייבר והלוחמה האלקטרונית",
     "status": "מתקפות סייבר אוטומטיות מבוססות בינה מלאכותית נגד גופים אוקראיניים"
    },
    {
     "name": "קו המגע הכללי",
     "status": "היערכות להפסקות אש זמניות לרגל חגי דצמבר וינואר לצד איומי תגובה על הפרות"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12150040-01",
     "title": "פסגת מנהיגי ה-G20 במיאמי: דיונים ועימות מול פוטין",
     "summary": "פסגת מנהיגי ה-G20 נפתחה במיאמי תחת אירוח נשיא ארצות הברית דונלד טראמפ. נשיא רוסיה ולדימיר פוטין נאם באמצעות שיחת וידאו, הכחיש כי מדובר בפלישה, תקף את הסנקציות והציב תנאים חדשים להסכם שלום לרבות אישור הלגיטימיות של בית המשפט החוקתי באוקראינה ועריכת משאל עם. מנהיגי גרמניה, בריטניה ואיטליה גינו את התנהלותו וקראו לו לסיים את המלחמה.",
     "axis": "דיפלומטי ובינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T09:15:49+00:00",
     "last_update_at": "2026-12-15T00:37:54+00:00",
     "what_is_not_verified": "היקף ההסכמות האמיתי בין הצדדים וההשלכות של ההצהרות על המשא ומתן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/live/2026/dec/14/g20-donald-trump-putin-zelenskyy-ukraine-burnham-economy-ai-latest-news-updates",
       "published_at": "2026-12-15T00:37:54+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/15/he-doesn-t-listen-he-talks-german-chancellor-friedrich-merz-says-russian-president-vladimir-putin-logged-off-right-after-addressing-the-g20-by-video",
       "published_at": "2026-12-14T23:38:13+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/g20-summit-exposes-divisions-among-world-leaders-on-everything-from-russias-war-to-global-economy/",
       "published_at": "2026-12-14T23:27:21+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2235037",
       "published_at": "2026-12-14T22:40:01+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4195232-leaders-of-eu-italy-canada-urge-putin-to-end-war-against-ukraine-at-g20-summit.html",
       "published_at": "2026-12-14T21:38:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4195226-zelensky-thanks-leaders-who-stood-up-to-putin-and-backed-ukraine-at-g20-summit.html",
       "published_at": "2026-12-14T21:15:00+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2235025",
       "published_at": "2026-12-14T21:02:01+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067762/",
       "published_at": "2026-12-14T19:52:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50472",
       "published_at": "2026-12-14T19:51:47+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/article/22066070",
       "published_at": "2026-12-14T19:47:36+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/byw2zoalme",
       "published_at": "2026-12-14T19:43:38+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/14/european-leaders-at-g20-summit-confront-vladimir-putin-over-ukraine",
       "published_at": "2026-12-14T19:39:20+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067753/",
       "published_at": "2026-12-14T18:50:00+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/14/russian-president-vladimir-putin-tells-the-g20-that-russia-never-invaded-ukraine",
       "published_at": "2026-12-14T18:23:45+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067750/",
       "published_at": "2026-12-14T18:23:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/putin-sets-new-peace-deal-condition-as-he-questions-ukraines-leadership-legitimacy/",
       "published_at": "2026-12-14T17:50:34+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cmwy0zje01glo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-14T09:15:49+00:00"
      }
     ],
     "places": [
      {
       "name": "מיאמי, ארצות הברית",
       "lat": 25.7742,
       "lon": -80.1936
      }
     ]
    },
    {
     "id": "UKRAINE-12150040-02",
     "title": "הכרזה על הפסקות אש זמניות לתקופת החגים",
     "summary": "נשיא ארצות הברית דונלד טראמפ ומשרד ההגנה הרוסי הודיעו על הפסקות אש זמניות לרגל חג המולד הקתולי, ראש השנה האזרחית וחג המולד האורתודוקסי. לפי ההודעה הרוסית, הלחימה והתקיפות יופסקו לאורך קו המגע בשלושה סבבים נפרדים בדצמבר ובינואר.",
     "axis": "משא ומתן והפסקות אש",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T13:51:22+00:00",
     "last_update_at": "2026-12-14T22:40:01+00:00",
     "what_is_not_verified": "האם אוקראינה אישרה באופן רשמי ומחייב את הפסקת האש וכיצד תיאכף בשטח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2235037",
       "published_at": "2026-12-14T22:40:01+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067762/",
       "published_at": "2026-12-14T19:52:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-russia-confirms-ceasefire-for-christmas-new-year-holidays/",
       "published_at": "2026-12-14T18:54:11+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067753/",
       "published_at": "2026-12-14T18:50:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067750/",
       "published_at": "2026-12-14T18:23:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067741/",
       "published_at": "2026-12-14T17:47:00+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/ckq6e3jy6gv5o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-14T16:23:19+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50463",
       "published_at": "2026-12-14T13:51:22+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12150040-03",
     "title": "מעצר חייל אוקראיני בחשד לריגול לטובת רוסיה במחוז קייב",
     "summary": "שירות הביטחון האוקראיני עצר חייל בחשד שהעביר מידע וסייע לכוון פגיעות רוסיות נגד מיקומי יחידת מערכות כלי טיס בלתי מאוישים של צבא אוקראינה.",
     "axis": "פנים וביטחון באוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T23:33:00+00:00",
     "last_update_at": "2026-12-14T23:33:00+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת שנגרמה כתוצאה מפעילות החייל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_ssu",
       "url": "https://www.ukrinform.net/rubric-crime/4194999-ssu-uncovers-russian-mole-afu-who-helped-target-drone-operators.html",
       "published_at": "2026-12-14T23:33:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12150040-04",
     "title": "מתקפת סייבר מבוססת בינה מלאכותית נגד גופי תקשורת ויעדים באוקראינה",
     "summary": "בדיקה טכנולוגית העלתה כי האקרים השתמשו במודלי בינה מלאכותית מסחריים כדי לבצע מתקפות סייבר אוטומטיות נגד כלי התקשורת קייב אינדיפנדנט ולפחות 117 גופים נוספים תוך עקיפת מנגנוני הגנה.",
     "axis": "סייבר וטכנולוגיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T20:47:30+00:00",
     "last_update_at": "2026-12-14T20:47:30+00:00",
     "what_is_not_verified": "זהות המפעילים הישירים של המתקפה והשיוך הרשמי המלא שלהם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_qurium",
       "url": "https://kyivindependent.com/inside-the-ai-driven-russian-cyberattack-on-kyiv-independent-other-targets/",
       "published_at": "2026-12-14T20:47:30+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12150040-05",
     "title": "שביית חיילים רוסים סמוך לזפוריז'יה והזמת תעמולה",
     "summary": "המודיעין הצבאי של אוקראינה פרסם תיעוד שבו נראים ארבעה חיילים רוסים שנשבו על ידי יחידת מבצעים מיוחדים במרחק כשלושים קילומטרים מהעיר זפוריז'יה, כמענה לטענות רוסיות קודמות על נוכחות כוחותיהם בשלט הכניסה לעיר.",
     "axis": "חזית הדרום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T19:18:00+00:00",
     "last_update_at": "2026-12-14T19:18:00+00:00",
     "what_is_not_verified": "הנסיבות המלאות של השבייה והתנאים שבהם צולם הסרטון",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_diu",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067759/",
       "published_at": "2026-12-14T19:18:00+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-12150040-06",
     "title": "דחיית הצעת חוק בפרלמנט הרוסי לאיסור תיעוד פגיעות כטב\"מים",
     "summary": "מועצת הדומה ברוסיה דחתה את הדיון בהצעת חוק שנועדה להטיל עונשי מאסר של עד חמש שנים וקנסות כספיים על מי שיפיץ תיעוד של תוצאות פגיעות תקיפות כטב\"מים אוקראיניות.",
     "axis": "פנים וחקיקה ברוסיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T19:47:43+00:00",
     "last_update_at": "2026-12-14T19:47:43+00:00",
     "what_is_not_verified": "משך הדחייה והאם החוק יועלה מחדש להצבעה בעתיד הקרוב",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/14/days-after-putin-balked-at-jailing-people-for-posting-footage-of-ukrainian-drone-strikes-russian-lawmakers-reportedly-put-off-a-bill-that-would-do-just-that-with-prison-terms-of-up-to-five-years",
       "published_at": "2026-12-14T19:47:43+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12150040-07",
     "title": "תוכנית להגבלת תעבורת אינטרנט זר ברוסיה",
     "summary": "הרשויות ברוסיה מקדמות יוזמה להטלת מכסה חודשית של חמישים גיגה-בייט לשימוש סלולרי באתרים מחוץ למדינה, כאשר מעבר למכסה יחויב בתשלום נוסף, לצד שקילת צעדים להגבלת קיבולת ערוצי התקשורת הבינלאומיים.",
     "axis": "פנים וצנזורה ברוסיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T20:24:38+00:00",
     "last_update_at": "2026-12-14T20:24:38+00:00",
     "what_is_not_verified": "מועד אישור ההצעה ומתי תיכנס לתוקף בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50473",
       "published_at": "2026-12-14T20:24:38+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12150040-08",
     "title": "מינוי מפקד חדש למערך הטילים והארטילריה של זרוע היבשה באוקראינה",
     "summary": "באוקראינה מונה מפקד חדש לכוחות הטילים והארטילריה של כוחות היבשה, קצין שפיקד בעבר על חטיבת ארטילריה נפרדת.",
     "axis": "פיקוד צבאי באוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T17:24:54+00:00",
     "last_update_at": "2026-12-14T17:24:54+00:00",
     "what_is_not_verified": "מניעי השינוי הפיקודי והשפעתו על המערך המבצעי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-appoints-new-commander-of-ground-forces-missile-troops-and-artillery-media-reports/",
       "published_at": "2026-12-14T17:24:54+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12150040-09",
     "title": "דיונים בין אוקראינה לישראל בנושא החזרת ילדים",
     "summary": "שגריר אוקראינה בישראל ונשיא מדינת ישראל דנו באפשרות להצטרפות ישראל ליוזמה שמטרתה השבת ילדים אוקראינים שגורשו או הועברו לרוסיה.",
     "axis": "דיפלומטי ובינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T00:27:00+00:00",
     "last_update_at": "2026-12-15T00:27:00+00:00",
     "what_is_not_verified": "האם ישראל תצטרף רשמית ליוזמה ומה יהיה היקף מעורבותה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4195016-israel-may-join-bring-kids-back-ua-initiative-ukrainian-embassy.html",
       "published_at": "2026-12-15T00:27:00+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מידת המחויבות וההסכמה המעשית של שני הצדדים ליישום מלא של הפסקת האש בחגים",
    "טענות רוסיה בנוגע לפגיעה בעיתונאים על ידי כוחות אוקראיניים",
    "טענות פוטין באשר לאיבוד הלגיטימיות של המוסדות המשפטיים והשלטוניים באוקראינה",
    "אמיתות תצלומי התעמולה הרוסיים בדבר הגעה לשלט הכניסה של זפוריז'יה",
    "הנתונים שהציג קנצלר גרמניה בדבר 700 אלף נפגעים לצבא רוסיה והיעדר הישגים טריטוריאליים"
   ],
   "map": {
    "confidence": "high",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "אירו/דולר",
     "value": 1.0754,
     "unit": "USD",
     "change_pct": -0.61,
     "source_id": "src_ecb",
     "as_of": "2026-12-14T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "דרישה לאישור הלגיטימיות של בית המשפט החוקתי וההנהגה בקייב כתנאי לשיחות",
      "הפסקת הסנקציות הכלכליות שהוטלו על ידי מדינות המערב",
      "קיום משאל עם באוקראינה לצורך הגעה להסכם שלום"
     ],
     "inferred": [
      "משיכת זמן ודחיית תהליכי משא ומתן ממשיים",
      "העמקת השליטה והצנזורה במידע ובתעבורת האינטרנט הפנימית"
     ],
     "forecast": [
      "המשך שימוש בהפסקות אש נקודתיות לצרכים טקטיים ותקשורתיים תוך הצבת תנאים נוקשים לכל הסדר קבוע"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "השגת שלום צודק וסיום המלחמה ללא כניעה לדרישות הרוסיות",
      "השבת ילדים שהועברו וגורשו לשטחי רוסיה",
      "חיזוק התמיכה הבינלאומית והגברת הלחץ המדיני והסנקציות על מוסקבה"
     ],
     "inferred": [
      "שמירה על הלגיטימיות השלטונית והתנגדות לניסיונות רוסיה לפגוע בה",
      "הגנה על תשתיות מפתח ומערכי כטב\"מים מפני ריגול ומתקפות סייבר"
     ],
     "forecast": [
      "המשך מאמץ בלימה בחזיתות השונות לצד ניסיונות לגייס ערבויות ביטחוניות נוספות ממדינות אירופה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/ckq6e3jy6gv5o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-15T00:40:35+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/14/european-leaders-at-g20-summit-confront-vladimir-putin-over-ukraine",
     "accessed_at": "2026-12-15T00:40:35+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/article/22066070",
     "accessed_at": "2026-12-15T00:40:35+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/ukraine-appoints-new-commander-of-ground-forces-missile-troops-and-artillery-media-reports/",
     "accessed_at": "2026-12-15T00:40:35+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/14/days-after-putin-balked-at-jailing-people-for-posting-footage-of-ukrainian-drone-strikes-russian-lawmakers-reportedly-put-off-a-bill-that-would-do-just-that-with-prison-terms-of-up-to-five-years",
     "accessed_at": "2026-12-15T00:40:35+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067759/",
     "accessed_at": "2026-12-15T00:40:35+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2235037",
     "accessed_at": "2026-12-15T00:40:35+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50473",
     "accessed_at": "2026-12-15T00:40:35+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4195016-israel-may-join-bring-kids-back-ua-initiative-ukrainian-embassy.html",
     "accessed_at": "2026-12-15T00:40:35+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/byw2zoalme",
     "accessed_at": "2026-12-15T00:40:35+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-14T10:59:24+00:00",
  "changes": {
   "UKRAINE-12150040-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מחלוקת סביב השתתפות רוסיה בוועידת ה-G20 במיאמי",
    "score": 1.0
   },
   "UKRAINE-12150040-02": {
    "kind": "new"
   },
   "UKRAINE-12150040-03": {
    "kind": "new"
   },
   "UKRAINE-12150040-04": {
    "kind": "new"
   },
   "UKRAINE-12150040-05": {
    "kind": "possible",
    "prev": "ניסיונות התקדמות רוסיים לעבר זפוריז'יה",
    "score": 0.633
   },
   "UKRAINE-12150040-06": {
    "kind": "new"
   },
   "UKRAINE-12150040-07": {
    "kind": "new"
   },
   "UKRAINE-12150040-08": {
    "kind": "new"
   },
   "UKRAINE-12150040-09": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-15T0043__north-202612150043.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-15T00:43:01+00:00",
   "window": {
    "from": "2026-12-14T00:43:01+00:00",
    "to": "2026-12-15T00:43:01+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612150043"
   },
   "summary": "בגזרה הצפונית חלה עליית מדרגה צבאית בעקבות תקיפת צה\"ל נגד תשתיות תת-קרקעיות של חיזבאללה בבקעת הלבנון, הראשונה בחסות הממשלה החדשה בישראל. בתוך לבנון מחריף העימות הפנימי בין מוסדות השלטון המנסים להגביל את נשק חיזבאללה לבין תומכי הארגון החוסמים מוקדי שלטון ותחבורה. במקביל, בסוריה פועל השלטון לביסוס ריבונותו באמצעות מעצר בכירי דאעש והסדרת מעמד הכורדים, תוך בחינת חידוש שיחות ביטחון עקיפות מול ישראל בתיווך אמריקאי.",
   "fronts": [
    {
     "name": "ישראל - חיזבאללה / לבנון",
     "status": "מתיחות גבוהה עקב חידוש תקיפות ישראליות בעומק הבקאע למניעת שיקום מערכי האמל\"ח"
    },
    {
     "name": "לבנון - פנים",
     "status": "משבר שלטוני והפגנות מחאה של חיזבאללה ושותפיו סביב סוגיית פירוק הנשק והברחות"
    },
    {
     "name": "ישראל - סוריה",
     "status": "היתכנות למגעים ביטחוניים בחסות אמריקאית על בסיס הסכמי העבר"
    },
    {
     "name": "סוריה - פנים / טרור",
     "status": "פעילות ביטחונית נגד תאי דאעש וצעדים שלטוניים לרישום אזרחי של האוכלוסייה הכורדית"
    }
   ],
   "events": [
    {
     "id": "NORTH-12150043-01",
     "title": "תקיפות אוויריות ישראליות נגד יעדי חיזבאללה בבקעת הלבנון",
     "summary": "מטוסי קרב תקפו אתרים תת-קרקעיים ששימשו לאחסון אמצעי לחימה ובעבר לייצור טילים במרחב הבקאע. בצה\"ל מסרו כי הפעולה בוצעה לאחר שזוהתה פעילות חמושים וכי התקבלו דיווחים מתושבים מקומיים, בעוד כלי תקשורת ציינו כי זו תקיפה ראשונה שאושרה על ידי הממשלה החדשה בישראל.",
     "axis": "ישראל - לבנון / חיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T20:51:42+00:00",
     "last_update_at": "2026-12-14T23:09:17+00:00",
     "what_is_not_verified": "היקף הנזק והנפגעים בתקיפות באזור הבקאע אינם ידועים בוודאות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25839",
       "published_at": "2026-12-14T21:32:51+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/bkvaxyalme",
       "published_at": "2026-12-14T23:09:17+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-strikes-lebanons-bekaa-first-time-september",
       "published_at": "2026-12-14T22:34:48+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/defense/article/22066626",
       "published_at": "2026-12-14T21:47:36+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135290",
       "published_at": "2026-12-14T21:36:25+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1398767",
       "published_at": "2026-12-14T21:34:32+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1398760",
       "published_at": "2026-12-14T21:15:10+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50474",
       "published_at": "2026-12-14T21:10:03+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95349",
       "published_at": "2026-12-14T20:51:42+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12150043-02",
     "title": "הפגנות וחסימות צירים בביירות במחאה על צעדי הממשלה נגד חיזבאללה",
     "summary": "תומכי חיזבאללה והמפלגה הסורית הסוציאלית-לאומית חסמו כבישים מרכזיים בביירות וסביב הבנק המרכזי ומשרד הפנים, בדרישה לעצור מהלכים ממשלתיים הנוגעים לחקירת הברחות אמצעי לחימה ולפירוק הארגון מנשקו.",
     "axis": "לבנון - פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T12:56:13+00:00",
     "last_update_at": "2026-12-14T19:26:28+00:00",
     "what_is_not_verified": "מידת הפגיעה הכלכלית בפועל בפעילות מוסדות הפיננסים בלבנון.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/162982/",
       "published_at": "2026-12-14T19:26:28+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/hezbollah-protesters-block-roads-near-lebanons-central-bank",
       "published_at": "2026-12-14T17:14:10+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/972489/from-roadblocks-to-state-institutions-hezbollah-expands-protest-campai/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972489",
       "published_at": "2026-12-14T15:15:00+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "or_unknown_origin",
       "url": "https://israel-alma.org/from-fighting-against-israel-to-protests-against-the-lebanese-government-the-syrian-social-nationalist-party-mobilizes-alongside-hezbollah/",
       "published_at": "2026-12-14T12:56:13+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-12150043-03",
     "title": "מעצר בכיר בארגון המדינה האסלאמית בסוריה",
     "summary": "כוחות הביטחון בסוריה לכדו במחוז א-רקה את סלימאן אל-עקאל, פעיל בכיר שהיה מקורב למנהיג הארגון לשעבר אבו בכר אל-בגדאדי והיה מעורב בפעולות הברחה של הנהגת הארגון ובמעשי טרור נוספים.",
     "axis": "סוריה - פנים / לחימה בטרור",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T21:36:36+00:00",
     "last_update_at": "2026-12-14T23:00:02+00:00",
     "what_is_not_verified": "פרטי המבצע המלאים ומיקום מעצרו המדויק בעת הפשיטה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/syria-says-captured-leader-close-former-jihadist-chief-baghdadi",
       "published_at": "2026-12-14T21:36:36+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/us-congratulates-syria-on-capture-of-senior-isis-operative/4159203",
       "published_at": "2026-12-14T23:00:02+00:00"
      }
     ],
     "places": [
      {
       "name": "א-רקה, סוריה",
       "lat": 35.9497,
       "lon": 39.0089
      }
     ]
    },
    {
     "id": "NORTH-12150043-04",
     "title": "יוזמה אמריקאית לבחינת חידוש שיחות ביטחון בין ישראל לסוריה",
     "summary": "השליח האמריקאי בארק הצביע על הזדמנות לחידוש המגעים הביטחוניים בין ירושלים לדמשק, כאשר ההנהגה בסוריה מדגישה כי כל סיכום יחייב הבטחת ריבונות ושמירה על הסכם הפרדת הכוחות משנת 1974.",
     "axis": "ישראל - סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T20:51:35+00:00",
     "last_update_at": "2026-12-14T20:51:35+00:00",
     "what_is_not_verified": "קיומן של שיחות ישירות בפועל בין המדינות או לוחות זמנים להתנעתן.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/americas/us-envoy-barrack-sees-opportunity-to-revive-syria-israel-security-talks/4159067",
       "published_at": "2026-12-14T20:51:35+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    },
    {
     "id": "NORTH-12150043-05",
     "title": "התקדמות משפטית בחקירת פיצוץ נמל ביירות",
     "summary": "השופט החוקר טארק ביטאר חידש את ההליכים וזימן עשרות אישים, כולל פוליטיקאים וקציני ביטחון בכירים בעבר, לקראת גיבוש כתב אישום בנוגע לאסון בנמל.",
     "axis": "לבנון - פנים / משפט",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T14:55:00+00:00",
     "last_update_at": "2026-12-14T21:30:34+00:00",
     "what_is_not_verified": "המועד הסופי לפרסום כתב האישום והיענות הבכירים לצווי הזימון.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/14/lebanon-judge-acts-on-beirut-port-blast-who-could-be-held-responsible?traffic_source=rss",
       "published_at": "2026-12-14T21:30:34+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/14/former-politicians-to-be-investigated-over-beirut-port-explosion?traffic_source=rss",
       "published_at": "2026-12-14T20:46:57+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/972517/six-years-after-beirut-port-blast-judicial-investigator-takes-new-step/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972517",
       "published_at": "2026-12-14T14:55:00+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-12150043-06",
     "title": "הצעת החלטה צרפתית לשינוי מנדט כוח יוניפי\"ל",
     "summary": "צרפת הפיצה טיוטת החלטה במועצת הביטחון של האו\"ם שתאפשר לכוח הבינלאומי להמשיך בפעילויות מצומצמות כגון פינוי מוקשים במהלך תקופת נסיגתו מדרום לבנון, לאחר התאמות עקב הסתייגות ארצות הברית.",
     "axis": "ישראל - לבנון / מועצת הביטחון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T17:34:15+00:00",
     "last_update_at": "2026-12-14T17:34:15+00:00",
     "what_is_not_verified": "הנוסח הסופי שיאושר בהצבעה במועצת הביטחון.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/france-seeks-un-vote-week-reduced-lebanon-peacekeeper-role",
       "published_at": "2026-12-14T17:34:15+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום לבנון, לבנון",
       "lat": 33.2481,
       "lon": 35.5119
      }
     ]
    },
    {
     "id": "NORTH-12150043-07",
     "title": "השלמת שלב שני בהענקת אזרחות סורית לתושבים כורדים",
     "summary": "משרד הפנים בסוריה הודיע על סיום שלב אימות הפרטים והראיונות עבור אלפי פונים כורדים, כחלק מיישום צו נשיאותי שמטרתו להסדיר את מעמדם ולבטל אפליה רבת שנים.",
     "axis": "סוריה - פנים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T18:53:07+00:00",
     "last_update_at": "2026-12-14T18:53:07+00:00",
     "what_is_not_verified": "מספרם הסופי של מקבלי האזרחות בתום השלב הבא בבדיקות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "fh_6bd456e241a116ae",
       "url": "https://english.enabbaladi.net/archives/2026/12/syria-completes-second-phase-of-citizenship-process-for-kurds/",
       "published_at": "2026-12-14T18:53:07+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספר הנפגעים והיקף הנזק הממשי שנגרם בתקיפות חיל האוויר בבקעת הלבנון",
    "האם מתקיימים מגעים רשמיים בפועל בין נציגי ישראל לסוריה",
    "עומק הפגיעה הכלכלית ביציבות הלירה הלבנונית בעקבות חסימת סניפי הבנק המרכזי",
    "זהות כלל האישים שייחקרו בצווי הזימון בפרשת פיצוץ נמל ביירות"
   ],
   "map": {
    "confidence": "medium",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3221,
     "unit": "ILS",
     "change_pct": 0.03,
     "source_id": "src_ecb",
     "as_of": "2026-12-14T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "סיכול ניסיונות השיקום וההתעצמות הצבאית של חיזבאללה",
      "מניעת איומים על אזרחי המדינה וכוחותיה תוך מחויבות להסכמים"
     ],
     "inferred": [
      "הפגנת נחישות מבצעית של הממשלה החדשה לפעול בעומק לבנון",
      "שימור חופש הפעולה הצבאי וקטיעת צירי הברחות אמל\"ח"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות בלבנון על כל זיהוי של פעילות צבאית באתרי חיזבאללה"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "התנגדות לצעדי הממשלה הלבנונית נגד נשק הארגון ודחיית ההגדרות של הברחת אמל\"ח",
      "המשך ההתנגדות לנוכחות הישראלית"
     ],
     "inferred": [
      "הפעלת לחץ אזרחי ופוליטי למניעת שלילת הלגיטימציה של נשק הארגון",
      "שיקום מערכי ייצור הטילים וההתבססות התת-קרקעית"
     ],
     "forecast": [
      "החרפת צעדי המחאה והחסימות בלבנון אם ימשכו ההליכים המשפטיים נגד הארגון"
     ]
    },
    {
     "actor": "ממשלת סוריה",
     "declared": [
      "שמירה על הריבונות הלאומית וכיבוד הסכם הפרדת הכוחות מ-1974",
      "חיסול תשתיות טרור של דאעש והענקת זכויות אזרחיות לאוכלוסייה הכורדית"
     ],
     "inferred": [
      "חתירה להכרה בינלאומית ולחיזוק התיאום מול ארצות הברית",
      "חיזוק המשילות המרכזית על פני כלל מחוזות המדינה"
     ],
     "forecast": [
      "המשך בדיקת התנאים לחידוש ערוצי שיח ביטחוניים מול ישראל"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "ריכוז כלל ההחלטות הצבאיות והביטחוניות בידי מוסדות המדינה הבלעדיים",
      "מיצוי חקירות הברחת הנשק ופיצוץ נמל ביירות בבתי המשפט"
     ],
     "inferred": [
      "עמידה בלחץ בינלאומי לפירוק מליציות תמורת סיוע כלכלי ומדיני",
      "מניעת הידרדרות לעימות פנים-לבנוני אלים"
     ],
     "forecast": [
      "קושי מתמשך באכיפת ההחלטות לפירוק נשק מול התנגדות רחוב עזה של חיזבאללה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/14/former-politicians-to-be-investigated-over-beirut-port-explosion?traffic_source=rss",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/from-fighting-against-israel-to-protests-against-the-lebanese-government-the-syrian-social-nationalist-party-mobilizes-alongside-hezbollah/",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/162982/",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/americas/us-envoy-barrack-sees-opportunity-to-revive-syria-israel-security-talks/4159067",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/syria-completes-second-phase-of-citizenship-process-for-kurds/",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/defense/article/22066626",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/972517/six-years-after-beirut-port-blast-judicial-investigator-takes-new-step/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972517",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1398760",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-strikes-lebanons-bekaa-first-time-september",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/france-seeks-un-vote-week-reduced-lebanon-peacekeeper-role",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135290",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50474",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25839",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95349",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/bkvaxyalme",
     "accessed_at": "2026-12-15T00:43:01+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-14T11:10:16+00:00",
  "changes": {
   "NORTH-12150043-01": {
    "kind": "new"
   },
   "NORTH-12150043-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "חסימות כבישים ומחאות תומכי חזבאללה בביירות על רקע פרשת נשק",
    "score": 0.817
   },
   "NORTH-12150043-03": {
    "kind": "possible",
    "prev": "פשיטה של כוחות ימ\"ם ושב\"כ בסוריה ומעצר חשודים בהברחת אמל\"ח",
    "score": 0.467
   },
   "NORTH-12150043-04": {
    "kind": "new"
   },
   "NORTH-12150043-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "זימון עשרות בכירים לחקירה בפרשת הפיצוץ בנמל ביירות",
    "score": 1.0
   },
   "NORTH-12150043-06": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "הצעת החלטה באו\"ם לסיום משימת יוניפי\"ל בדרום לבנון",
    "score": 0.65
   },
   "NORTH-12150043-07": {
    "kind": "new"
   }
  }
 }
};
