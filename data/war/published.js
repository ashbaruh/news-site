/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-19T0043__yemen-202612190043.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-19T00:43:38+00:00",
   "window": {
    "from": "2026-12-18T00:43:38+00:00",
    "to": "2026-12-19T00:43:38+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612190043"
   },
   "summary": "העימות בתימן מחריף כאשר כוחות החות'ים מהדקים את המצור הממושך על העיר תעז ומנהלים חילופי אש ותקיפות כטב\"מים מול כוחות הממשלה. במקביל, החות'ים הרחיבו את תקיפותיהם מעבר לגבול לעבר יעדי תשתית ואנרגיה בסעודיה, כולל פגיעה בתחנת חלוקת חשמל באזור ג'אזאן. במרחב הימי הסמוך נמשכת פעילות פיקוח צבאית בינלאומית לצד התקדמות חות'ית לעבר מצר באב אל-מנדב.",
   "fronts": [
    {
     "name": "חזית דרום סעודיה",
     "status": "תקיפות אוויריות ופגיעה בתשתיות חשמל לצד יירוטים"
    },
    {
     "name": "חזית פנים-תימנית (מחוז תעז)",
     "status": "קרבות קרקעיים, הפגזות הדדיות והידוק מצור חות'י"
    },
    {
     "name": "הזירה הימית (מפרץ עדן ומצר באב אל-מנדב)",
     "status": "הידוק אחיזה יבשתית חות'ית ופעילות אכיפה ימית בינלאומית"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12190043-01",
     "title": "תקיפת החות'ים נגד מתקני חשמל ואנרגיה בסעודיה",
     "summary": "החות'ים שיגרו תקיפות לעבר מתקני נפט, גז ותחנות כוח בסעודיה. הקואליציה בהובלת סעודיה דיווחה כי עצם אווירי פגע בתחנת חלוקת חשמל באל-מדאיא שבמחוז ג'אזאן, גרם לשרפה בשנאי ולשיבוש קצר באספקת החשמל, ללא נפגעים.",
     "axis": "דרום סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T15:14:02+00:00",
     "last_update_at": "2026-12-19T00:04:19+00:00",
     "what_is_not_verified": "טענות החות'ים על פגיעה בבתי זיקוק ותחנות כוח בריאד ובמחוז המזרחי לא אומתו על ידי מקורות רשמיים בסעודיה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-they-targeted-energy-facilities-across-saudi",
       "published_at": "2026-12-19T00:04:19+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-targeted-electrical-station-jazan-coalition-says",
       "published_at": "2026-12-18T19:15:54+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-claim-string-strikes-saudi-arabia-and-yemen",
       "published_at": "2026-12-18T15:14:02+00:00"
      }
     ],
     "places": [
      {
       "name": "אל מדאיא, סעודיה",
       "lat": 16.7701,
       "lon": 42.7311
      },
      {
       "name": "ג'אזאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      },
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12190043-02",
     "title": "הסלמת הקרבות והפגזות במחוז תעז",
     "summary": "הפגזה של החות'ים במערב תעז הביאה להרג של שני בני אדם ולפציעת שישה נוספים. במקביל, כוחות ממשלת תימן ביצעו תקיפות כטב\"מים ותקיפות אוויריות נגד עמדות החות'ים וצירי האספקה שלהם, בעוד העיר נתונה תחת מצור מוגבר וניתוק קווי תקשורת.",
     "axis": "מחוז תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T12:30:26+00:00",
     "last_update_at": "2026-12-18T22:36:39+00:00",
     "what_is_not_verified": "טענת החות'ים על גרימת עשרות נפגעים בקרב כוחות הממשלה בהתכנסויות בתעז ובאל-ג'וף לא אומתה באופן עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthi-shelling-kills-two-including-child-yemens-besieged-taiz",
       "published_at": "2026-12-18T22:36:39+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/un-backs-unifil-lebanon-withdrawal-iran-steps-tanker-attacks",
       "published_at": "2026-12-18T17:45:41+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-claim-string-strikes-saudi-arabia-and-yemen",
       "published_at": "2026-12-18T15:14:02+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/tv-shows/the-observers/20261218-houthi-rebels-tighten-siege-yemen-taiz",
       "published_at": "2026-12-18T12:30:26+00:00"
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
     "id": "YEMEN-12190043-03",
     "title": "עליית כוחות צי אירופיים על מכלית במפרץ עדן",
     "summary": "כוחות משימה ימית של האיחוד האירופי עלו על סיפון מכלית נפט בשם אם די מירנדה במפרץ עדן ואימתו כי כלי השיט פועל ללא לאומיות מוגדרת.",
     "axis": "מפרץ עדן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T17:00:56+00:00",
     "last_update_at": "2026-12-18T17:00:56+00:00",
     "what_is_not_verified": "מטרת מסלול המכלית והגורמים המפעילים אותה לא פורטו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/eu-naval-forces-board-second-sanctioned-tanker-in-gulf-of-aden/",
       "published_at": "2026-12-18T17:00:56+00:00"
      }
     ],
     "places": [
      {
       "name": "מפרץ עדן",
       "lat": 12.6147,
       "lon": 47.5063
      }
     ]
    }
   ],
   "not_verified": [
    "פגיעה בבתי זיקוק בריאד ובמתקן גז במחוז המזרחי בסעודיה",
    "מספר הנפגעים המדויק מקרב כוחות ממשלת תימן בהפצצות החות'ים באל-ג'וף ובתעז",
    "היקף 1016 הפעולות שיוחסו לכוחות המזוינים נגד החות'ים בכותרת הידיעה"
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
     "value": 3.3173,
     "unit": "ILS",
     "change_pct": -1.39,
     "source_id": "src_ecb",
     "as_of": "2026-12-18T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "התנועה החות'ית",
     "declared": [
      "תקיפת מתקני נפט, גז ותחנות כוח ברחבי סעודיה",
      "פגיעה בהתכנסויות צבאיות של כוחות ממשלת תימן",
      "ביצוע פעולות יירוט נגד מטוסי קרב סעודיים"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי וצבאי על סעודיה כדי להרתיעה מפעולה",
      "הכרעת המערכה על העיר תעז באמצעות ניתוק תשתיות ומצור",
      "השגת שליטה במבואות מצר באב אל-מנדב"
     ],
     "forecast": [
      "המשך שיגור כטב\"מים וטילים לעבר מתקנים אסטרטגיים בסעודיה",
      "החרפת המשבר ההומניטרי והתגברות הלחימה סביב תעז"
     ]
    },
    {
     "actor": "הקואליציה בהובלת סעודיה וממשלת תימן",
     "declared": [
      "הגנה על ריבונות סעודיה ומתקניה האזרחיים מפני טרור",
      "תקיפת עמדות וצירי אספקה של החות'ים בתעז",
      "השבת שירותי תקשורת ואינטרנט לתושבי תעז המנותקים"
     ],
     "inferred": [
      "בלימת ההתקדמות של החות'ים לעבר חופי הים האדום ונתיבי השיט",
      "צמצום נזקים לאספקת החשמל והאנרגיה בממלכה הסעודית"
     ],
     "forecast": [
      "הגברת התקיפות האוויריות נגד קווי האספקה של החות'ים",
      "המשך מאמצים דיפלומטיים לגיוס לחץ בינלאומי להסרת המצור מתעז"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/tv-shows/the-observers/20261218-houthi-rebels-tighten-siege-yemen-taiz",
     "accessed_at": "2026-12-19T00:43:38+00:00"
    },
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/eu-naval-forces-board-second-sanctioned-tanker-in-gulf-of-aden/",
     "accessed_at": "2026-12-19T00:43:38+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-claim-string-strikes-saudi-arabia-and-yemen",
     "accessed_at": "2026-12-19T00:43:38+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/un-backs-unifil-lebanon-withdrawal-iran-steps-tanker-attacks",
     "accessed_at": "2026-12-19T00:43:38+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-18T06:01:01+00:00",
  "changes": {
   "YEMEN-12190043-01": {
    "kind": "possible",
    "prev": "חילופי מהלומות חוצי-גבול בין סעודיה לחות'ים במקביל ללחימה בתעז",
    "score": 0.467
   },
   "YEMEN-12190043-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "אזהרת האו\"ם מפני אסון הומניטרי בעקבות המצור והקרבות בתעז",
    "score": 0.817
   },
   "YEMEN-12190043-03": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-19T0040__iran-202612190040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-19T00:40:44+00:00",
   "window": {
    "from": "2026-12-18T00:40:44+00:00",
    "to": "2026-12-19T00:40:44+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612190040"
   },
   "summary": "העימות הצבאי והכלכלי בין ארצות הברית וישראל לבין איראן נמשך בעוצמה גבוהה, כאשר כוחות הצי האמריקני מקיימים מצור ימי ממושך על הנמלים האיראניים. במקביל, טהראן מפעילה לחץ נגדי באמצעות שיגור טילי חוף-ים ואיומים ממוקדים על תנועת השיט במצרי הורמוז, בעוד שלוחותיה בעיראק ניצבות תחת לחץ פנימי להתפרק מנשקן. ישראל וארה\"ב מהדקות את התיאום המדיני והביטחוני לבלימת פרויקט הגרעין, לצד הפעלת לחץ סנקציות כלכליות נרחב על תעשיית הנפט האיראנית.",
   "fronts": [
    {
     "name": "המצור הימי והמערכה במפרץ הפרסי ומצרי הורמוז",
     "status": "הסלמה ימית הכוללת שיגור עשרות טילי חוף-ים איראניים ואכיפת מצור ממושך בידי הצי האמריקני"
    },
    {
     "name": "הזירה הפוליטית-צבאית בעיראק",
     "status": "עימות פנימי על פירוק מוקדי הכוח והחימוש של המיליציות הפרו-איראניות במרחב ג'ורף א-סחר"
    },
    {
     "name": "החזית הכלכלית והדיפלומטית נגד תוכנית הגרעין",
     "status": "הטלת סנקציות אמריקניות חדשות לצד מאמצים ישראליים לרתום שותפות בינלאומיות לבלימת ההתגרענות"
    }
   ],
   "events": [
    {
     "id": "IRAN-12190040-01",
     "title": "דונלד טראמפ קורא לקונגרס לאשר את תקציב ההגנה לסיום המערכה מול איראן",
     "summary": "נשיא ארצות הברית דונלד טראמפ הצהיר כי הוא זקוק לאישור חוק ההגנה בקונגרס כדי לסיים את הפעולה הצבאית מול איראן, תוך שיבוח המצור הימי האמריקני על הנמלים האיראניים.",
     "axis": "ישראל-ארה\"ב-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:16:55+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T00:16:55+00:00",
     "last_update_at": "2026-12-19T00:16:55+00:00",
     "what_is_not_verified": "הטענה בדבר קריסת הצבא והכלכלה האיראנית כפי שטען טראמפ אינה מאומתת עצמאית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/need-congress-pass-defence-bill-finish-job-iran-trump-says",
       "published_at": "2026-12-19T00:16:55+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12190040-02",
     "title": "איראן מאשימה את ארה\"ב בחימוש מתנגדי משטר ותפיסת כלי נשק",
     "summary": "איראן דיווחה כי ארצות הברית ממשיכה לחמש גורמי אופוזיציה במדינה, וטענה כי החרימה קרוב ל-500 כלי נשק שהוברחו לאורך החודש האחרון.",
     "axis": "ישראל-ארה\"ב-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T00:00:00+00:00",
     "last_update_at": "2026-12-19T00:00:00+00:00",
     "what_is_not_verified": "אין אימות עצמאי לטענה על תפיסת 500 כלי נשק מוברחים או למעורבות ישירה של ארה\"ב בחימושם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/19/iran-war-live-tehran-accuses-us-of-arming-dissidents-seizes-weapons?traffic_source=rss",
       "published_at": "2026-12-19T00:00:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12190040-03",
     "title": "הטלת סנקציות אמריקניות חדשות על סחר בנפט ובפטרוכימיה מאיראן",
     "summary": "מחלקת המדינה של ארצות הברית הודיעה על הטלת עיצומים על רשת של חברות ספנות, עמילי מכס ויחידים מהודו, פקיסטן וטורקיה בגין מעורבות בהפצת נפט ותוצרים פטרוכימיים איראניים.",
     "axis": "ישראל-ארה\"ב-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T18:36:59+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T18:36:59+00:00",
     "last_update_at": "2026-12-18T18:36:59+00:00",
     "what_is_not_verified": "אין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_04e0025e240e08a2",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-issues-new-iran-related-sanctions-targeting-petroleum-and",
       "published_at": "2026-12-18T18:36:59+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12190040-04",
     "title": "שיגור טילי חוף-ים ואיומים של משמרות המהפכה במצרי הורמוז",
     "summary": "משמרות המהפכה של איראן שיגרו 25 טילי חוף-ים בפרק זמן קצר והזהירו מפני תקיפה מדויקת של מכליות המבצעות העברות נפט בים במטרה לשבש את חופש השיט במצר.",
     "axis": "מצרי הורמוז והמפרץ הפרסי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T11:54:54+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T11:54:54+00:00",
     "last_update_at": "2026-12-18T12:33:18+00:00",
     "what_is_not_verified": "מידת הדיוק והיקף הנזק הממשי של השיגורים הימיים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_c0cf462da84f5f8d",
       "url": "https://en.irna.ir/news/86353333/IRGC-Navy-vows-firmer-action-against-unauthorized-ship-to-ship",
       "published_at": "2026-12-18T12:33:18+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "fh_c0cf462da84f5f8d",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22094161",
       "published_at": "2026-12-18T11:54:54+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12190040-05",
     "title": "מתיחות סביב פירוק מוקדי מיליציית גדודי חזבאללה בעיראק",
     "summary": "ראש ממשלת עיראק ביקר בג'ורף א-סחר והורה למיליציות הפרו-איראניות להתפרק מנשקן, בעוד מפקד המיליציה מצהיר על המשך ההגנה על איראן וסירוב להיכנע.",
     "axis": "עיראק והמיליציות הפרו-איראניות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T09:05:19+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T09:05:19+00:00",
     "last_update_at": "2026-12-18T23:43:29+00:00",
     "what_is_not_verified": "מידת הנסיגה המלאה בפועל והיקף השליטה המחודשת של כוחות הממשל בג'ורף א-סחר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612188187",
       "published_at": "2026-12-18T23:43:29+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135479",
       "published_at": "2026-12-18T16:43:10+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/iraq-militia-rejects-weapons-confiscations-defying-prime-minister",
       "published_at": "2026-12-18T11:46:30+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22093401",
       "published_at": "2026-12-18T09:05:19+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'ורף א-סחר, עיראק",
       "lat": 32.8682,
       "lon": 44.2159
      }
     ]
    },
    {
     "id": "IRAN-12190040-06",
     "title": "הארכת הצבת נושאת המטוסים האמריקנית לאכיפת המצור הימי על איראן",
     "summary": "ארצות הברית האריכה בפעם השלישית ברציפות את משימת נושאת המטוסים ג'ורג' ה' וו' בוש, שפועלת באזור לצורך הטלת מצור ימי על נמלי איראן.",
     "axis": "ישראל-ארה\"ב-איראן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T06:17:13+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T06:17:13+00:00",
     "last_update_at": "2026-12-18T06:17:13+00:00",
     "what_is_not_verified": "אין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22092949",
       "published_at": "2026-12-18T06:17:13+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12190040-07",
     "title": "הצהרות ראש ממשלת ישראל בנושא בלימת תוכנית הגרעין האיראנית",
     "summary": "ראש ממשלת ישראל גדי איזנקוט שוחח עם מקבילו ההודי והדגיש כי מניעת נשק גרעיני מאיראן עומדת בראש סדר העדיפויות של ישראל, לקראת פגישות מתואמות בארה\"ב.",
     "axis": "ישראל-ארה\"ב-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T10:43:53+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T10:43:53+00:00",
     "last_update_at": "2026-12-18T18:00:08+00:00",
     "what_is_not_verified": "פרטי המבצע להוצאת אורניום שבוטל אינם מפורטים מעבר לכותרת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_16f9e08bd489cab8",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/eisenkot-says-india-remain-top-priority-israel",
       "published_at": "2026-12-18T18:00:08+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "fh_16f9e08bd489cab8",
       "url": "https://www.maariv.co.il/breaking-news/article-1400104",
       "published_at": "2026-12-18T17:46:59+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_16f9e08bd489cab8",
       "url": "https://www.ynet.co.il/news/article/hjbe6igwxg",
       "published_at": "2026-12-18T16:12:09+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_16f9e08bd489cab8",
       "url": "https://www.al-monitor.com/originals/2026/12/ahead-trump-meeting-eisenkot-seeks-closer-us-coordination-iran-lebanon",
       "published_at": "2026-12-18T10:43:53+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת איראן בדבר תפיסת 500 כלי נשק מוברחים שסופקו ישירות בידי ארה\"ב למתנגדי משטר",
    "טענות הנשיא טראמפ שלפיהן לאיראן אין כיום צבא, נפט או כסף כלל",
    "היקף הפירוק והנסיגה המעשיים של כוחות גדודי חזבאללה ממעוזם בג'ורף א-סחר",
    "פרטי ומהות המבצע המדווח להוצאת אורניום שבוטל ברגע האחרון"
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
     "value": 3.3173,
     "unit": "ILS",
     "change_pct": -1.39,
     "source_id": "src_ecb",
     "as_of": "2026-12-18T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ארצות הברית",
     "declared": [
      "להשלים את המערכה הצבאית נגד איראן באמצעות אישור חוק ההגנה בקונגרס",
      "לשלול מטהראן הכנסות כספיות באמצעות עיצומים ממוקדים על סחר בפטרוכימיה ונפט",
      "להבטיח מצור ימי יעיל ורציף על הנמלים האיראניים"
     ],
     "inferred": [
      "הפלת היכולות הצבאיות והכלכליות של המשטר האיראני עד לקריסתו ללא כניסה לעימות קרקעי נרחב"
     ],
     "forecast": [
      "הממשל ימשיך להיאבק מול הקונגרס על הגדלת תקציבי הביטחון לאור הימשכות פריסת נושאות המטוסים"
     ]
    },
    {
     "actor": "איראן",
     "declared": [
      "הפסקת התוקפנות הצבאית האמריקנית והכרת וושינגטון בתבוסתה",
      "פגיעה ממוקדת בספינות המבצעות העברות נפט לא מורשות במצרי הורמוז",
      "העמדה לדין של גורמים אמריקניים על פשעי מלחמה"
     ],
     "inferred": [
      "שימוש באיום על נתיבי הסחר הימיים במפרץ הפרסי כמנוף לחץ לעצירת המצור הכלכלי על המדינה"
     ],
     "forecast": [
      "משמרות המהפכה ימשיכו בתקיפות ושיבוש תנועת המכליות במצרי הורמוז אם המצור הימי האמריקני יימשך"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הצבת מניעת התגרענותה של איראן בראש סדר העדיפויות הביטחוני והמדיני",
      "הידוק שיתוף הפעולה האסטרטגי והביטחוני מול הממשל האמריקני והודו"
     ],
     "inferred": [
      "הבטחת אספקת נשק אמריקנית רציפה ותיאום מבצעי לתקיפה עתידית של אתרי גרעין"
     ],
     "forecast": [
      "הדרג המדיני יפעל לתיאום קווים אדומים צבאיים מול טראמפ בפגישתם הקרובה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/19/iran-war-live-tehran-accuses-us-of-arming-dissidents-seizes-weapons?traffic_source=rss",
     "accessed_at": "2026-12-19T00:40:44+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/ahead-trump-meeting-eisenkot-seeks-closer-us-coordination-iran-lebanon",
     "accessed_at": "2026-12-19T00:40:44+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612188187",
     "accessed_at": "2026-12-19T00:40:44+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86353333/IRGC-Navy-vows-firmer-action-against-unauthorized-ship-to-ship",
     "accessed_at": "2026-12-19T00:40:44+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22092949",
     "accessed_at": "2026-12-19T00:40:44+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1400104",
     "accessed_at": "2026-12-19T00:40:44+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/eisenkot-says-india-remain-top-priority-israel",
     "accessed_at": "2026-12-19T00:40:44+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135479",
     "accessed_at": "2026-12-19T00:40:44+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hjbe6igwxg",
     "accessed_at": "2026-12-19T00:40:44+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-18T05:50:30+00:00",
  "changes": {
   "IRAN-12190040-01": {
    "kind": "new"
   },
   "IRAN-12190040-02": {
    "kind": "possible",
    "prev": "חשיפת נשק בלתי מאויש ואיומים בהרחבת העימות מצד איראן",
    "score": 0.467
   },
   "IRAN-12190040-03": {
    "kind": "new"
   },
   "IRAN-12190040-04": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "הנחת מוקשים ימיים במצר הורמוז בידי משמרות המהפכה",
    "score": 0.65
   },
   "IRAN-12190040-05": {
    "kind": "new"
   },
   "IRAN-12190040-06": {
    "kind": "new"
   },
   "IRAN-12190040-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "היערכות לפגישת ראש ממשלת ישראל עם נשיא ארצות הברית",
    "score": 0.65
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-19T0042__ukraine-202612190042.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-19T00:42:00+00:00",
   "window": {
    "from": "2026-12-18T00:42:00+00:00",
    "to": "2026-12-19T00:42:00+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612190042"
   },
   "summary": "העימות בין אוקראינה לרוסיה מאופיין בהמשך קרבות עזים בחזית המזרחית ובתקיפות הדדיות על נתיבי תחבורה ותשתיות אסטרטגיות, לרבות פגיעה בספינות סוחר בים השחור ותקיפת גשר קרץ'. במקביל לפעילות הצבאית, חלה הסלמה במערכה הכלכלית-משטרית באמצעות סנקציות חדשות של האיחוד האירופי, לצד מתיחויות בצמרת ההנהגה האוקראינית בעקבות דיווחים על התפטרות השגריר ולרי זלוז'ני.",
   "fronts": [
    {
     "name": "חזית דונצק (דוברופיליה וקראמטורסק)",
     "status": "קרבות בלימה והתקפות נגד אוקראיניות אל מול הפצצות כבדות מן האוויר של כוחות רוסיה"
    },
    {
     "name": "זירת הים השחור וחופי רומניה",
     "status": "פגיעות כטב\"מים בכלי שיט אזרחיים ומסחריים המובילים תבואה לעבר נמלי אוקראינה"
    },
    {
     "name": "חזית חצי האי קרים (גשר קרץ')",
     "status": "ניסיונות שיבוש קווי אספקה רוסיים באמצעות מתקפות כטב\"מים על תשתית הרכבת"
    },
    {
     "name": "עורף אוקראינה (דניפרו, ויניצה)",
     "status": "מתקפות טילים, כטב\"מים והפצצות הפוגעות במבנים אזרחיים ובתשתיות חשמל"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12190042-01",
     "title": "תקיפת כטב\"מים על ספינות בים השחור סמוך לחופי רומניה",
     "summary": "מכלית בשם Oris Sofi הנושאת דגל פנמה הותקפה, ככל הנראה באמצעות כטב\"ם, במימיה הטריטוריאליים של רומניה מדרום לתעלת סולינה בעת שהייתה בדרכה לנמל איזמאיל. 13 אנשי צוות חולצו ורב החובל הטורקי נעדר. כמו כן נמסר על תקיפת 3 ספינות באזור.",
     "axis": "הים השחור",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T18:52:00+00:00",
     "last_update_at": "2026-12-19T00:18:07+00:00",
     "what_is_not_verified": "גורם השיגור המדויק ומצב רב החובל הנעדר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/drones-strike-3-ships-off-romanias-black-sea-coast/",
       "published_at": "2026-12-19T00:18:07+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50562",
       "published_at": "2026-12-18T20:03:12+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/18/8068438/",
       "published_at": "2026-12-18T18:52:00+00:00"
      }
     ],
     "places": [
      {
       "name": "סולינה, רומניה",
       "lat": 45.1558,
       "lon": 29.655
      },
      {
       "name": "איזמאיל, אוקראינה",
       "lat": 45.3495,
       "lon": 28.8383
      }
     ]
    },
    {
     "id": "UKRAINE-12190042-02",
     "title": "תקיפה אוקראינית על גשר הרכבת בקרץ' המחבר את קרים לרוסיה",
     "summary": "כטב\"מים אוקראיניים תקפו את גשר הרכבת במיצר קרץ'. תנועת הרכבות הופסקה זמנית וחודשה לאחר מספר שעות; לפי הדיווחים הנזק לגשר אינו חמור.",
     "axis": "קרים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T13:22:23+00:00",
     "last_update_at": "2026-12-18T21:45:15+00:00",
     "what_is_not_verified": "היקף הנזק המדויק לגשר וסוג האמצעים שבהם נעשה שימוש",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cvglrr7804rro?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-18T21:45:15+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/18/ukraine-fresh-drone-strike-kerch-bridge-annexed-crimea-russia",
       "published_at": "2026-12-18T13:22:23+00:00"
      }
     ],
     "places": [
      {
       "name": "קרץ', קרים",
       "lat": 45.3563,
       "lon": 36.4671
      }
     ]
    },
    {
     "id": "UKRAINE-12190042-03",
     "title": "התקיפה האוקראינית על בית הזיקוק אילסקי בדרום רוסיה",
     "summary": "ערוצי ניטור דיווחו כי כוחות אוקראיניים תקפו את בית הזיקוק לנפט אילסקי בדרום רוסיה.",
     "axis": "עומק רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T21:05:14+00:00",
     "last_update_at": "2026-12-18T21:05:14+00:00",
     "what_is_not_verified": "היקף הנזק בבית הזיקוק ואישור רשמי של הפגיעה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-reportedly-strikes-russias-ilsky-oil-refinery/",
       "published_at": "2026-12-18T21:05:14+00:00"
      }
     ],
     "places": [
      {
       "name": "אילסקי, רוסיה",
       "lat": 44.8459,
       "lon": 38.5608
      }
     ]
    },
    {
     "id": "UKRAINE-12190042-04",
     "title": "פגיעות והפצצות רוסיות במחוז דניפרופטרובסק ובמחוז דונצק",
     "summary": "שני אזרחים נפצעו ופגיעה נגרמה למכללה לאמנות בעיר דניפרו. בנוסף, פצצות מסוג FAB-250 הוטלו על הכפר פריליסנה שבמחוז דונצק, שם נהרגה אישה וארבעה נפצעו.",
     "axis": "מזרח אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T18:16:00+00:00",
     "last_update_at": "2026-12-18T19:39:00+00:00",
     "what_is_not_verified": "ההשלכות המלאות של ההרס בשטח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/18/8068447/",
       "published_at": "2026-12-18T19:39:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/18/8068431/",
       "published_at": "2026-12-18T18:16:00+00:00"
      }
     ],
     "places": [
      {
       "name": "דניפרו, אוקראינה",
       "lat": 51.5567,
       "lon": 30.6122
      },
      {
       "name": "פריליסנה, אוקראינה",
       "lat": 48.8318,
       "lon": 37.2903
      }
     ]
    },
    {
     "id": "UKRAINE-12190042-05",
     "title": "שחרור דוברופיליה מידי כוחות רוסיים",
     "summary": "הצבא האוקראיני דיווח כי טיהר את היישוב דוברופיליה מכוחות רוסיים למרות נחיתות מספרית של ארבעה לאחד.",
     "axis": "חזית דונצק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T18:48:24+00:00",
     "last_update_at": "2026-12-18T18:48:24+00:00",
     "what_is_not_verified": "המצב הטקטי המדויק באזור דוברופיליה מפי צדדים בלתי תלויים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-dobropillia-cleared-of-russian-troops-despite-being-outnumbered-4-to-1-ukraine-says/",
       "published_at": "2026-12-18T18:48:24+00:00"
      }
     ],
     "places": [
      {
       "name": "דוברופיליה, אוקראינה",
       "lat": 48.4683,
       "lon": 37.0903
      }
     ]
    },
    {
     "id": "UKRAINE-12190042-06",
     "title": "דיווחים סותרים סביב התפטרות ולרי זלוז'ני מתפקיד השגריר בבריטניה",
     "summary": "דווח כי ולרי זלוז'ני הגיש מכתב התפטרות מתפקידו כשגריר אוקראינה בבריטניה, דבר שאושר על ידי יועצת התקשורת שלו, בעוד לשכת הנשיא ומשרד החוץ באוקראינה מסרו כי טרם התקבל מכתב רשמי.",
     "axis": "הזירה הפוליטית-דיפלומטית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T17:52:27+00:00",
     "last_update_at": "2026-12-18T23:05:01+00:00",
     "what_is_not_verified": "האם מכתב ההתפטרות נמסר והתקבל רשמית אצל הנשיא זלנסקי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2238199",
       "published_at": "2026-12-18T23:05:01+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2238195",
       "published_at": "2026-12-18T22:31:00+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22095203",
       "published_at": "2026-12-18T20:44:33+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4196873-presidents-office-denies-zaluzhnyi-has-submitted-resignation-as-ukraines-ambassador-to-uk.html",
       "published_at": "2026-12-18T20:18:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraines-ambassador-to-uk-valerii-zaluzhnyi-resigns/",
       "published_at": "2026-12-18T18:07:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50559",
       "published_at": "2026-12-18T17:56:21+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/18/valerii-zaluzhnyi-ukraine-s-former-commander-in-chief-tenders-his-resignation-as-ukraine-s-ambassador-to-britain-according-to-ukrainska-pravda",
       "published_at": "2026-12-18T17:52:27+00:00"
      }
     ],
     "places": [
      {
       "name": "לונדון, בריטניה",
       "lat": 51.5074,
       "lon": -0.1278
      },
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      }
     ]
    },
    {
     "id": "UKRAINE-12190042-07",
     "title": "האיחוד האירופי הטיל הגבלות יצוא על גליצרין לרוסיה והחמיר הנחיות ויזה",
     "summary": "האיחוד האירופי אסר יצוא גליצרין לרוסיה עקב שימושו כמרכיב בחומרי נפץ, ובנוסף קבעה הנציבות האירופית חובת הצהרה לאזרחי רוסיה המבקשים אשרות שנגן כי לא נטלו חלק בלחימה באוקראינה במסגרת חבילת הסנקציות ה-22.",
     "axis": "סנקציות וכלכלה בינלאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T19:53:13+00:00",
     "last_update_at": "2026-12-18T19:56:34+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/eu-bans-exports-to-russia-of-key-explosives-component-after-kyiv-independent-investigation/",
       "published_at": "2026-12-18T19:56:34+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/18/european-commission-requires-russians-applying-for-schengen-visas-to-certify-they-haven-t-taken-part-in-russia-s-war-against-ukraine",
       "published_at": "2026-12-18T19:53:13+00:00"
      }
     ],
     "places": [
      {
       "name": "בריסל, בלגיה",
       "lat": 50.8467,
       "lon": 4.3525
      }
     ]
    },
    {
     "id": "UKRAINE-12190042-08",
     "title": "עסקת חילופי שבויים גדולה בתיווך ארצות הברית בגבול בלארוס-אוקראינה",
     "summary": "שליחים מארצות הברית פיקחו על חילופי כ-3,400 שבויים אוקראינים ורוסים בגבול בלארוס-אוקראינה.",
     "axis": "משא ומתן וסוגיית השבויים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T05:00:03+00:00",
     "last_update_at": "2026-12-18T05:00:03+00:00",
     "what_is_not_verified": "הרכב השבויים המדויק מכל צד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/us-news/2026/dec/18/kushner-and-witkoff-russia-ukraine",
       "published_at": "2026-12-18T05:00:03+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת גראסימוב בדבר היערכות נאט\"ו לפריסת 300,000 עד 800,000 חיילים בגבול רוסיה ותוכניות למצור על קלינינגרד",
    "דיווחים על שימוש אוקראיני במערכת לוויינית ישראלית HiSKY במהלך התקיפה בגשר קרים",
    "קבלת מכתב ההתפטרות הרשמי של ולרי זלוז'ני על ידי נשיא אוקראינה וולודימיר זלנסקי",
    "ההיקף המדויק של הנזק שנגרם לבית הזיקוק לנפט אילסקי בדרום רוסיה"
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
     "value": 1.0704,
     "unit": "USD",
     "change_pct": -0.07,
     "source_id": "src_ecb",
     "as_of": "2026-12-18T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "טיהור שטחים כבושים ופגיעה בריכוזי כוחות רוסיים ושדות תעופה צבאיים",
      "רכש צי ימי ייעודי להבטחת ייצוא התבואה במרחב הים השחור"
     ],
     "inferred": [
      "שיבוש צירי אספקה לוגיסטיים קריטיים של צבא רוסיה בקרים ובדרום",
      "גיוס דעת הקהל הבינלאומית ולחץ להמשך סיוע מערבי למרות מתיחות מול הממשל בארה\"ב"
     ],
     "forecast": [
      "המשך מיקוד בתקיפת מתקני אנרגיה ותשתיות קשר עמוק בתוך שטח רוסיה ובחצי האי קרים"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "הגדלת סדר הכוחות של הצבא והוכחת עליונות מערכות הנשק הרוסיות על פני המערביות",
      "התרעה מפני תוכניות נאט\"ו להנחתת תבוסה אסטרטגית על רוסיה והגנה על מובלעת קלינינגרד"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי ולוגיסטי על אוקראינה דרך שיבוש חופש השיט והובלת הדגנים בים השחור",
      "המשך שחיקת מערך האנרגיה והתשתיות האזרחיות של אוקראינה כדי לערער את העורף"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות בים השחור נגד ספינות סוחר והגברת הפצצות אוויריות במזרח אוקראינה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cvglrr7804rro?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-19T00:42:00+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/us-news/2026/dec/18/kushner-and-witkoff-russia-ukraine",
     "accessed_at": "2026-12-19T00:42:00+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22095203",
     "accessed_at": "2026-12-19T00:42:00+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/eu-bans-exports-to-russia-of-key-explosives-component-after-kyiv-independent-investigation/",
     "accessed_at": "2026-12-19T00:42:00+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/18/european-commission-requires-russians-applying-for-schengen-visas-to-certify-they-haven-t-taken-part-in-russia-s-war-against-ukraine",
     "accessed_at": "2026-12-19T00:42:00+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/18/8068431/",
     "accessed_at": "2026-12-19T00:42:00+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2238195",
     "accessed_at": "2026-12-19T00:42:00+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50559",
     "accessed_at": "2026-12-19T00:42:00+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4196873-presidents-office-denies-zaluzhnyi-has-submitted-resignation-as-ukraines-ambassador-to-uk.html",
     "accessed_at": "2026-12-19T00:42:00+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-18T05:59:59+00:00",
  "changes": {
   "UKRAINE-12190042-01": {
    "kind": "new"
   },
   "UKRAINE-12190042-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתקפת כטב\"מים וטילים לעבר גשר קרים וחצי האי קרים",
    "score": 0.817
   },
   "UKRAINE-12190042-03": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "תקיפה אוקראינית בליפצק שברוסיה",
    "score": 0.65
   },
   "UKRAINE-12190042-04": {
    "kind": "new"
   },
   "UKRAINE-12190042-05": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "טיהור כוחות רוסיים שהסתננו לעיר דוברופיליה",
    "score": 1.0
   },
   "UKRAINE-12190042-06": {
    "kind": "new"
   },
   "UKRAINE-12190042-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "אישור חבילת הסנקציות ה-22 של האיחוד האירופי נגד רוסיה",
    "score": 1.0
   },
   "UKRAINE-12190042-08": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "עסקת חילופי שבויים בהיקף של כ-3,400 בני אדם בגבול בלארוס-אוקראינה",
    "score": 1.0
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-19T0046__north-202612190046.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-19T00:46:11+00:00",
   "window": {
    "from": "2026-12-18T00:46:11+00:00",
    "to": "2026-12-19T00:46:11+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612190046"
   },
   "summary": "הגזרה הצפונית מתאפיינת בשינוי משמעותי במערך הבינלאומי בדרום לבנון בעקבות החלטת מועצת הביטחון של האו\"ם על סיום מנדט יוניפי\"ל והסגת כוחותיו בהדרגה עד סוף 2027, מהלך שנתקל בגינוי חריף מצד חזבאללה לצד מתיחות פנימית גוברת מול הממשלה בביירות. בחזית הסורית מפעיל צה\"ל מגבלות תנועה וחקלאות באזור קוניטרה, בעוד שהצבא הורה על השעיית ירי ארטילרי שאינו מיועד למטרות מאומתות בעקבות פגיעה קטלנית בעמדת אונדו\"ף בחרמון. במקביל, טורקיה בוחנת שינוי מדיניות מהותי כלפי מעמד הפליטים הסורים שבשטחה על רקע המצב השלטוני החדש בסוריה.",
   "fronts": [
    {
     "name": "דרום לבנון",
     "status": "אישור החלטת או\"ם על נסיגה הדרגתית של יוניפי\"ל עד סוף 2027, לצד המשך נוכחות ישראלית בחלק מהאזורים וסירוב חזבאללה להתפרק מנשקו"
    },
    {
     "name": "פנים לבנון (ביירות)",
     "status": "מחאות, חסימות כבישים וירי זיקוקים של תומכי חזבאללה נגד ממשלת לבנון בעקבות טיפול בפרשת מטעני חבלה"
    },
    {
     "name": "דרום סוריה (קוניטרה והחרמון)",
     "status": "הגבלות צבאיות ישראליות על כניסת חקלאים סורים, לצד עצירת ירי ארטילרי לא מאומת לאחר הריגת ארבעה פקחי אונדו\"ף"
    },
    {
     "name": "טורקיה-סוריה",
     "status": "בחינה טורקית של ביטול מעמד הגנה זמנית לכ-2.2 מיליון סורים והסדרתם תחת משטר אשרות"
    }
   ],
   "events": [
    {
     "id": "NORTH-12190046-01",
     "title": "מועצת הביטחון של האו\"ם אישרה מתווה לנסיגת יוניפי\"ל מלבנון",
     "summary": "מועצת הביטחון קיבלה החלטה פשרה שהציעה צרפת (החלטה 2844) ברוב של 13 קולות והימנעות של רוסיה וסין, הקובעת כי המנדט של כוח יוניפי\"ל יסתיים ב-31 בדצמבר 2026 ותתבצע נסיגה הדרגתית שתושלם עד סוף 2027.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T17:36:22+00:00",
     "last_update_at": "2026-12-18T21:34:12+00:00",
     "what_is_not_verified": "הסמכויות המדויקות שייוותרו בידי הכוח במהלך תקופת הנסיגה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/18/18-12-clip-unifil-withdrawal-lebanon?traffic_source=rss",
       "published_at": "2026-12-18T21:34:12+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/lebanon-peacekeepers-continue-missions-during-2027-drawdown",
       "published_at": "2026-12-18T21:27:18+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/lebanon-peacekeepers-continue-missions-during-2027-drawdown-un-security-council",
       "published_at": "2026-12-18T20:30:19+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/c65y1yde4ke1o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-18T19:57:35+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135493",
       "published_at": "2026-12-18T19:54:59+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50561",
       "published_at": "2026-12-18T19:21:09+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/un-security-council-backs-phased-unifil-exit-lebanon",
       "published_at": "2026-12-18T18:46:30+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hksdblqzqg",
       "published_at": "2026-12-18T18:01:51+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/unsc-approves-frances-resolution-gradual-unifil-withdrawal-lebanon-what-know",
       "published_at": "2026-12-18T17:49:00+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22095075",
       "published_at": "2026-12-18T17:44:39+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/world/un-security-council-adopts-resolution-on-gradual-unifil-withdrawal-from-lebanon/4164140",
       "published_at": "2026-12-18T17:36:22+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12190046-02",
     "title": "חזבאללה גינה את החלטת האו\"ם על יוניפי\"ל וטען שהיא מתעלמת מנוכחות צה\"ל",
     "summary": "ארגון חזבאללה מתח ביקורת חריפה על החלטת מועצת הביטחון להוצאת יוניפי\"ל, הגדיר אותה תפנית מסוכנת וטען שהיא מתעלמת מהמשך השליטה הישראלית באזורים בדרום לבנון.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T18:59:31+00:00",
     "last_update_at": "2026-12-18T21:27:18+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/lebanon-peacekeepers-continue-missions-during-2027-drawdown",
       "published_at": "2026-12-18T21:27:18+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50561",
       "published_at": "2026-12-18T19:21:09+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/hezbollah-says-un-resolution-ignores-israeli-occupation-south-lebanon",
       "published_at": "2026-12-18T18:59:31+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12190046-03",
     "title": "מחאות וחסימות כבישים על ידי תומכי חזבאללה בביירות",
     "summary": "תומכי חזבאללה חסמו שני צירים מרכזיים בביירות ונכנסו ליומם ה-18 של הפגנות נגד החלטת הממשלה להעביר את תיק חומרי הנפץ בדהר אל-בידר למועצה השיפוטית, כאשר נרשם גם ירי זיקוקים לעבר מטה הממשלה.",
     "axis": "לבנון פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T13:42:17+00:00",
     "last_update_at": "2026-12-18T19:47:12+00:00",
     "what_is_not_verified": "מידת המעורבות הישירה של הנהגת חזבאללה בירי הזיקוקים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135492",
       "published_at": "2026-12-18T19:47:12+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/hezbollah-supporters-block-2-major-roads-in-lebanese-capital-beirut/4164155",
       "published_at": "2026-12-18T17:55:09+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135490",
       "published_at": "2026-12-18T17:02:05+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22094570",
       "published_at": "2026-12-18T13:42:17+00:00"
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
     "id": "NORTH-12190046-04",
     "title": "הגבלת ירי ארטילרי של צה\"ל בעקבות פגיעה בכוח אונדו\"ף בסוריה",
     "summary": "הרמטכ\"ל אייל זמיר הורה על עצירת ירי ארטילרי ומרגמות שאינו מיועד למטרות אויב מאומתות בכלל הגזרות, בעקבות תקרית בחרמון הסורי שבה נהרגו ארבעה חיילי שמירת שלום נפאלים של אונדו\"ף מפגז שסטה מיעדו.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T14:19:41+00:00",
     "last_update_at": "2026-12-18T19:07:31+00:00",
     "what_is_not_verified": "ממצאי התחקיר הסופיים בצה\"ל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/no-difference-gadi-eisenkot-coming-us-prepare-diplomatic-sleight-hand",
       "published_at": "2026-12-18T19:07:31+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/syzdv0z11xe",
       "published_at": "2026-12-18T16:16:12+00:00"
      },
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/israel-restricts-artillery-fire-after-deadly-un-strike-in-syria/",
       "published_at": "2026-12-18T15:22:57+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383966651",
       "published_at": "2026-12-18T14:19:41+00:00"
      }
     ],
     "places": [
      {
       "name": "החרמון הסורי, סוריה",
       "lat": 33.4169,
       "lon": 35.8564
      }
     ]
    },
    {
     "id": "NORTH-12190046-05",
     "title": "חיילי צה\"ל מנעו מחקלאים סורים לעבד אדמות בקוניטרה",
     "summary": "כוחות צה\"ל מנעו מתושבים ומחקלאים בכפרים באזור הכפרי של קוניטרה בדרום-מערב סוריה לגשת לאדמותיהם ולחרוש אותן סמוך לגדר ההפרדה, תוך שימוש בירי אזהרה כדי להרחיקם.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T21:46:56+00:00",
     "last_update_at": "2026-12-18T21:46:56+00:00",
     "what_is_not_verified": "היקף הנזק והאבדות בעונות החקלאיות הקודמות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "fh_1bfe345ba54bb817",
       "url": "https://english.enabbaladi.net/archives/2026/12/israeli-forces-block-quneitra-farmers-from-their-land/",
       "published_at": "2026-12-18T21:46:56+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-אסבחה, סוריה",
       "lat": 32.9795,
       "lon": 35.8844
      }
     ]
    },
    {
     "id": "NORTH-12190046-06",
     "title": "טורקיה בוחנת ביטול מעמד ההגנה הזמנית לפליטים סורים",
     "summary": "שר הפנים הטורקי מוסטפא צ'יפצ'י הודיע כי אנקרה שוקלת לבטל את מעמד ההגנה הזמנית למיליוני סורים בשטחה ולעבור למערכת אשרות רגילה, לאור הערכת המצב מחדש לאחר נפילת המשטר הסורי.",
     "axis": "טורקיה-סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T16:25:35+00:00",
     "last_update_at": "2026-12-18T16:25:35+00:00",
     "what_is_not_verified": "מועד יישום השינוי ומעמדם המדויק של העובדים הזרים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/turkey-considers-ending-temporary-protection-for-syrians/",
       "published_at": "2026-12-18T16:25:35+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות חזבאללה לפיהן כוחות זרים עתידיים ללא מנדט או\"ם ייחשבו ככוחות כיבוש",
    "טענות החקלאים בקוניטרה בדבר היקף הירי הישיר לעבר רכוש ובעלי חיים בשנה החולפת",
    "ממצאי החקירה הסופיים של צה\"ל לגבי הסיבה המדויקת לסטיית הפגז בחרמון הסורי"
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
     "value": 3.3173,
     "unit": "ILS",
     "change_pct": -1.39,
     "source_id": "src_ecb",
     "as_of": "2026-12-18T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חזבאללה",
     "declared": [
      "התנגדות עקרונית לכל פריסת כוח זר בדרום לבנון ללא מנדט או\"ם והסכמה לאומית, והגדרתו ככוח כיבוש",
      "דרישה לנסיגה מלאה של כוחות צה\"ל מכל השטחים המוחזקים בדרום לבנון",
      "מחאה גלויה נגד ממשלת לבנון בעניין העברת תיק חומרי הנפץ למועצה השיפוטית"
     ],
     "inferred": [
      "שמירה על מאגר הנשק והמעמד הצבאי חרף לחצים בינלאומיים ופנימיים להתפרק מנשק",
      "ערעור הלגיטימציה של ממשלת לבנון וסיכול ניסיונות להגביל את חופש הפעולה שלו"
     ],
     "forecast": [
      "החרפת העימותים הפוליטיים וההפגנות מול מוסדות המדינה בביירות",
      "המשך התנגדות אקטיבית וחיכוך מול כל כוח בינלאומי או אירופי שייפרס לאימון כוחות לבנוניים"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "בירור וקבלת החלטת האו\"ם על מנת למנוע ואקום ביטחוני בדרום המדינה עם עזיבת יוניפי\"ל",
      "דרישה להפסקת התקיפות הישראליות ונסיגת כוחות צה\"ל משטחי לבנון"
     ],
     "inferred": [
      "ניסיון להרחיב את הריבונות והאכיפה המשפטית מול חזבאללה בסיוע כוחות צבא ומשלחות אימון אירופיות"
     ],
     "forecast": [
      "התמודדות עם חוסר יציבות אזרחית וביטחונית מצד תומכי חזבאללה לקראת תום מנדט כוחות האו\"ם"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הגבלת ירי ארטילרי ומרגמות בגזרות הצפון רק למטרות אויב מאומתות לצורכי תחקור תקרית אונדו\"ף",
      "מניעת התקרבות חשודים לגדר ההפרדה בגבול סוריה לצורך הגנה והפגנת נוכחות"
     ],
     "inferred": [
      "שימור רצועת חיץ ואחיזה בשטחים שולטים בדרום לבנון ובדרום-מערב סוריה למניעת התבססות מחדש של גורמים עוינים",
      "מזעור תקריות בינלאומיות וחיכוך דיפלומטי מול כוחות האו\"ם ומדינות האזור"
     ],
     "forecast": [
      "המשך פעילות אכיפה קפדנית לאורך הגבול בסוריה לצד זהירות מוגברת בשימוש בארטילריה"
     ]
    },
    {
     "actor": "טורקיה",
     "declared": [
      "בחינת סיום מעמד ההגנה הזמנית לסורים ומעבר למערכת אשרות רגילה כדי לנהל כוח אדם וצרכי תעשייה",
      "התאמת מדיניות ההגירה בעקבות נפילת המשטר הסורי"
     ],
     "inferred": [
      "עידוד חזרת פליטים לסוריה לצד שמירה על פועלים חיוניים לתעשייה המקומית בטורקיה"
     ],
     "forecast": [
      "צמצום הדרגתי נוסף במספר האזרחים הסורים בעלי מעמד פליט בטורקיה והחמרת הפיקוח על מעברי הגבול"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/18/18-12-clip-unifil-withdrawal-lebanon?traffic_source=rss",
     "accessed_at": "2026-12-19T00:46:11+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/unsc-approves-frances-resolution-gradual-unifil-withdrawal-lebanon-what-know",
     "accessed_at": "2026-12-19T00:46:11+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/hezbollah-supporters-block-2-major-roads-in-lebanese-capital-beirut/4164155",
     "accessed_at": "2026-12-19T00:46:11+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/c65y1yde4ke1o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-19T00:46:11+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/turkey-considers-ending-temporary-protection-for-syrians/",
     "accessed_at": "2026-12-19T00:46:11+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22094570",
     "accessed_at": "2026-12-19T00:46:11+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/no-difference-gadi-eisenkot-coming-us-prepare-diplomatic-sleight-hand",
     "accessed_at": "2026-12-19T00:46:11+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/lebanon-peacekeepers-continue-missions-during-2027-drawdown",
     "accessed_at": "2026-12-19T00:46:11+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135490",
     "accessed_at": "2026-12-19T00:46:11+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50561",
     "accessed_at": "2026-12-19T00:46:11+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383966651",
     "accessed_at": "2026-12-19T00:46:11+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/syzdv0z11xe",
     "accessed_at": "2026-12-19T00:46:11+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-18T06:02:09+00:00",
  "changes": {
   "NORTH-12190046-01": {
    "kind": "new"
   },
   "NORTH-12190046-02": {
    "kind": "new"
   },
   "NORTH-12190046-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מחאות חזבאללה ומשבר אשפה בביירות",
    "score": 1.0
   },
   "NORTH-12190046-04": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "פגיעה קטלנית בכוח האו\"ם בסוריה",
    "score": 1.0
   },
   "NORTH-12190046-05": {
    "kind": "new"
   },
   "NORTH-12190046-06": {
    "kind": "new"
   }
  }
 }
};
