/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-20T1559__yemen-202612201559.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-20T15:59:03+00:00",
   "window": {
    "from": "2026-12-19T15:59:03+00:00",
    "to": "2026-12-20T15:59:03+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612201559"
   },
   "summary": "העימות הצבאי בין החות'ים לקואליציה בהובלת סעודיה ולממשלת תימן מסלים בחילופי מהלומות חוצי-גבולות לאחר קריסת הפסקת האש. החות'ים ביצעו תקיפות כטב\"מים נגד מתקן גז בג'דה ותשתיות אנרגיה נוספות, ושיגרו איומים מפורשים לפגוע בנמלי סעודיה בים האדום. במקביל, הקואליציה פעלה נגד ספינות ומאגרים בנמל ראס עיסא, וצבא תימן מדווח על תקיפות נרחבות ונטרול מאות פעילים בשטח.",
   "fronts": [
    {
     "name": "חזית תימן - ערב הסעודית",
     "status": "הסלמה בתקיפות כטב\"מים נגד מתקני אנרגיה ואיומים ישירים על נמלים"
    },
    {
     "name": "חזית פנים-תימנית (ממשלת תימן מול החות'ים)",
     "status": "לחימה עצימה הכוללת מאות תקיפות הדדיות והפרות מתועדות במחוזות שונים"
    },
    {
     "name": "ציר הים האדום ונמל ראס עיסא",
     "status": "פעילות סיכול ימית של הקואליציה נגד הברחות ומתיחות גוברת סביב הנמלים"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12201559-01",
     "title": "פגיעת כטב\"ם חות'י במתקן גז בעיר ג'דה בסעודיה",
     "summary": "כטב\"ם ששוגר על ידי החות'ים פגע במתקן של חברת הגז ח'זין בעיר ג'דה שלחוף הים האדום, כך נמסר מטעם הקואליציה בהובלת סעודיה, על רקע החרפת הלחימה בין הצדדים.",
     "axis": "תימן - ערב הסעודית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T14:04:52+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T14:04:52+00:00",
     "last_update_at": "2026-12-20T09:24:33+00:00",
     "what_is_not_verified": "היקף הנזק המדויק למתקן הגז אינו מפורט בדיווחים.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/20/saudi-led-coalition-says-houthi-drone-hits-jeddah-gas-facility?traffic_source=rss",
       "published_at": "2026-12-20T09:24:33+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/iranian-specialist-killed-assassination-blast-tehran",
       "published_at": "2026-12-20T08:39:48+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50577",
       "published_at": "2026-12-19T14:04:52+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'דה, ערב הסעודית",
       "lat": 21.5504,
       "lon": 39.1742
      }
     ]
    },
    {
     "id": "YEMEN-12201559-02",
     "title": "פעולת הקואליציה בנמל ראס עיסא ויירוט כלי שיט",
     "summary": "הקואליציה בראשות סעודיה תקפה מחסנים המשמשים את החות'ים בנמל ראס עיסא במערב תימן, ופעלה נגד שלוש ספינות החשודות בהברחה שנכנסו למים הטריטוריאליים ללא היתר ותוך עקיפת מנגנון הבדיקה של האו\"ם.",
     "axis": "הקואליציה בראשות סעודיה - תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T17:41:21+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T17:41:21+00:00",
     "last_update_at": "2026-12-20T02:39:09+00:00",
     "what_is_not_verified": "פרטי הספינות המעורבות וזהות המפעילים שלהן לא נמסרו על ידי הקואליציה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation/",
       "published_at": "2026-12-20T02:39:09+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation",
       "published_at": "2026-12-19T20:46:36+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-saudi-strikes-kill-10-sanaa",
       "published_at": "2026-12-19T17:41:21+00:00"
      }
     ],
     "places": [
      {
       "name": "ראס עיסא, תימן",
       "lat": 15.1885,
       "lon": 42.6625
      }
     ]
    },
    {
     "id": "YEMEN-12201559-03",
     "title": "איום חות'י לתקוף נמלים סעודיים ודרישה לפינויים",
     "summary": "החות'ים איימו לפגוע בנמלי הים האדום של ערב הסעודית וקראו לפינוי מידי שלהם, בתגובה לפעולות הקואליציה בנמל ראס עיסא שבשליטתם.",
     "axis": "תימן - ערב הסעודית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T17:41:21+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T17:41:21+00:00",
     "last_update_at": "2026-12-20T09:24:33+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/20/saudi-led-coalition-says-houthi-drone-hits-jeddah-gas-facility?traffic_source=rss",
       "published_at": "2026-12-20T09:24:33+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-182",
       "published_at": "2026-12-20T08:02:39+00:00"
      },
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation/",
       "published_at": "2026-12-20T02:39:09+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation",
       "published_at": "2026-12-19T20:46:36+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-saudi-strikes-kill-10-sanaa",
       "published_at": "2026-12-19T17:41:21+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12201559-04",
     "title": "טענת החות'ים על תקיפה אווירית קטלנית בצנעא",
     "summary": "משרד הבריאות של החות'ים טען כי כלי טיס של סעודיה תקפו כביש ראשי ותחנת דלק מצפון לצנעא, וגרמו למותם של עשרה בני אדם ולפציעתם של שלושים ושלושה.",
     "axis": "הקואליציה בראשות סעודיה - תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T17:41:21+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T17:41:21+00:00",
     "last_update_at": "2026-12-20T08:39:48+00:00",
     "what_is_not_verified": "הקואליציה בראשות סעודיה לא דיווחה על תקיפות כלשהן בצנעא, ומספר הנפגעים מבוסס רק על הצהרת החות'ים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/iranian-specialist-killed-assassination-blast-tehran",
       "published_at": "2026-12-20T08:39:48+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-saudi-strikes-kill-10-sanaa",
       "published_at": "2026-12-19T17:41:21+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    },
    {
     "id": "YEMEN-12201559-05",
     "title": "הצהרת החות'ים על תקיפת תחנות כוח ותשתיות אנרגיה בסעודיה",
     "summary": "הדובר הצבאי של החות'ים טען כי הארגון פגע בשלוש תחנות כוח באזור ג'אזאן וגרם לנזק ולהפסקת חשמל, לאחר שטען יום קודם לכן לפגיעה בבתי זיקוק ותשתיות בריאד ובג'אזאן.",
     "axis": "תימן - ערב הסעודית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T17:41:21+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T17:41:21+00:00",
     "last_update_at": "2026-12-19T17:41:21+00:00",
     "what_is_not_verified": "אין אימות עצמאי או אישור סעודי לגבי עצם הפגיעה בתחנות הכוח או הפסקת החשמל הנטענת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-saudi-strikes-kill-10-sanaa",
       "published_at": "2026-12-19T17:41:21+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'אזאן, ערב הסעודית",
       "lat": 16.8947,
       "lon": 42.558
      },
      {
       "name": "ריאד, ערב הסעודית",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12201559-06",
     "title": "הודעת צבא תימן על פגיעה במאות יעדים ופעילי חות'ים",
     "summary": "הכוחות המזוינים של תימן דיווחו על ביצוע 1574 פעולות תקיפה נגד עמדות וריכוזים של המיליציות החות'יות ועל נטרול 298 ממפקדיהן ופעיליהן.",
     "axis": "מלחמת האזרחים בתימן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T14:31:23+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T14:31:23+00:00",
     "last_update_at": "2026-12-20T14:31:23+00:00",
     "what_is_not_verified": "הנתונים מבוססים על הודעת צבא תימן בלבד ולא אומתו באופן בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_83b79a30b9fcc785",
       "url": "https://www.sabanew.net/viewstory/158074",
       "published_at": "2026-12-20T14:31:23+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12201559-07",
     "title": "תיעוד הפרות של החות'ים במחוז תעז",
     "summary": "דוח זכויות אדם תיעד 1093 פשעים והפרות שביצעו החות'ים במחוז תעז בתוך שבוע אחד.",
     "axis": "מלחמת האזרחים בתימן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T12:25:32+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T12:25:32+00:00",
     "last_update_at": "2026-12-20T12:25:32+00:00",
     "what_is_not_verified": "פרטי המקרים והמתודולוגיה של הדוח לא פורטו בטקסט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158052",
       "published_at": "2026-12-20T12:25:32+00:00"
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
     "id": "YEMEN-12201559-08",
     "title": "בחינת נשק מקוצר בייצור מקומי בצפון תימן",
     "summary": "סרטון שהופץ מציג מבחן השוואתי שנערך בצפון תימן בין רובה סער מקוצר מדגם קרינקוב שלפי הטענה יוצר מקומית, לבין דגם רוסי מקורי, לבדיקת חדירה ואמינות ירי.",
     "axis": "מלחמת האזרחים בתימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T20:59:53+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T20:59:53+00:00",
     "last_update_at": "2026-12-19T20:59:53+00:00",
     "what_is_not_verified": "לא ניתן לאמת האם מכלולי הנשק אכן יוצרו מאפס בתימן או שמדובר בהרכבה ובהסבה של חלפים קיימים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50590",
       "published_at": "2026-12-19T20:59:53+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת החות'ים בדבר תקיפה אווירית סעודית בצנעא ומספר הנפגעים בה",
    "טענת החות'ים על פגיעה בתחנות כוח בג'אזאן והפסקת חשמל בעקבותיה",
    "היקף הנזק המדויק שנגרם לחברת הגז ח'זין בג'דה",
    "האם רובה הסער המקוצר שנבחן בצפון תימן יוצר כולו בייצור מקומי",
    "נתוני צבא תימן על מספר התקיפות והפעילים שנוטרלו"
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
     "actor": "החות'ים (אנצאר אללה)",
     "declared": [
      "פינוי מידי של כל נמלי הים האדום של ערב הסעודית",
      "תקיפת מתקני אנרגיה ותחנות כוח בעומק סעודיה בתגובה לפעולותיה בתימן"
     ],
     "inferred": [
      "הרתעת הקואליציה מהמשך פגיעה בנמלים ובאספקה שבשליטתם",
      "הפגנת יכולת פגיעה מדויקת בתשתיות אסטרטגיות סעודיות"
     ],
     "forecast": [
      "המשך שיגור כטב\"מים וטילים לעבר מתקנים כלכליים ונמלים בסעודיה",
      "החרפת האיומים והפעולות נגד תנועת כלי שיט בים האדום"
     ]
    },
    {
     "actor": "הקואליציה בראשות סעודיה וממשלת תימן",
     "declared": [
      "סיכול הברחות של משאבים ואמצעי לחימה דרך נמלי תימן ללא היתר",
      "פגיעה במחסנים וביעדים צבאיים של המיליציות החות'יות"
     ],
     "inferred": [
      "הידוק המצור הימי על הנמלים שבשליטת החות'ים ואכיפת מנגנוני הפיקוח של האו\"ם",
      "הפחתת הלחץ הצבאי על כוחות הקרקע של ממשלת תימן"
     ],
     "forecast": [
      "המשך יירוט של כלי שיט חשודים במרחב הימי של תימן",
      "תקיפות אוויריות ממוקדות נגד מוקדי שיגור ומחסנים של החות'ים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/20/saudi-led-coalition-says-houthi-drone-hits-jeddah-gas-facility?traffic_source=rss",
     "accessed_at": "2026-12-20T15:59:03+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation",
     "accessed_at": "2026-12-20T15:59:03+00:00"
    },
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation/",
     "accessed_at": "2026-12-20T15:59:03+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-182",
     "accessed_at": "2026-12-20T15:59:03+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/yemens-houthis-say-saudi-strikes-kill-10-sanaa",
     "accessed_at": "2026-12-20T15:59:03+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158052",
     "accessed_at": "2026-12-20T15:59:03+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50590",
     "accessed_at": "2026-12-20T15:59:03+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-20T03:43:43+00:00",
  "changes": {
   "YEMEN-12201559-01": {
    "kind": "new"
   },
   "YEMEN-12201559-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "יירוט טיל שיוט וכטב\"ם חות'יים ששוגרו לעבר אזור ריאד",
    "score": 1.0
   },
   "YEMEN-12201559-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "החות'ים מאיימים לתקוף נמלים סעודיים בים סוף וקוראים לפינויים",
    "score": 1.0
   },
   "YEMEN-12201559-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות אוויריות בצנעא המיוחסות לקואליציה הסעודית",
    "score": 1.0
   },
   "YEMEN-12201559-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "תקיפות חות'יות נגד תשתיות חשמל ואנרגיה במחוז ג'אזאן",
    "score": 1.0
   },
   "YEMEN-12201559-06": {
    "kind": "new"
   },
   "YEMEN-12201559-07": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "התרחבות שליטת החות'ים ונפגעים אזרחיים במחוז תעז",
    "score": 1.0
   },
   "YEMEN-12201559-08": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-20T1548__iran-202612201548.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-20T15:48:17+00:00",
   "window": {
    "from": "2026-12-19T15:48:17+00:00",
    "to": "2026-12-20T15:48:17+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612201548"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל מתאפיין בלחץ כלכלי וצבאי גובר, הכולל מצור ימי אמריקאי על יצוא הנפט האיראני וחילופי איומים בתגובה צבאית נחרצת. במקביל, פיצוץ רכב סמוך לטהראן שבו נהרג מומחה טכנולוגי נחקר כחשד לחיסול ממוקד, כאשר צה\"ל הכחיש מעורבות באירוע. בציר האזורי, איראן משמרת את תמיכתה בחזבאללה תוך התמודדות עם פגיעות בתשתיות אנרגיה ואירועי פיצוץ של מכליות במצר הורמוז.",
   "fronts": [
    {
     "name": "זירת איראן - ארצות הברית",
     "status": "מצור ימי אמריקאי ופגיעה בתשתיות נפט מול איומים איראניים בפגיעה בחיילי ארה\"ב במקרה של חידוש הלחימה"
    },
    {
     "name": "החזית החשאית / ישראל - איראן",
     "status": "חיסול מומחה טכנולוגי/גרעיני סמוך לטהראן לצד הכחשה רשמית מצד צה\"ל והערכות על שיגור כטב\"ם איראני בעבר"
    },
    {
     "name": "מצר הורמוז",
     "status": "מתיחות ביטחונית ושיבושים בתנועת הנפט בעקבות פיצוצים והתלקחות מכליות"
    },
    {
     "name": "ציר איראן - חזבאללה",
     "status": "תיאום הדוק ותמיכה איראנית מתמשכת בלבנון על רקע הפגנות פנימיות בביירות"
    }
   ],
   "events": [
    {
     "id": "IRAN-12201548-01",
     "title": "פיצוץ רכב וחיסול מומחה בכיר מערבית לטהראן",
     "summary": "שני בני אדם, בהם מומחה בכיר ונהגו, נהרגו בפיצוץ רכב באזור ספאדשת במחוז מלארד ממערב לטהראן, באירוע שנחקר כחשד לחיסול ממוקד.",
     "axis": "איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T08:30:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T11:27:07+00:00",
     "last_update_at": "2026-12-20T14:58:40+00:00",
     "what_is_not_verified": "זהות המומחה (האם מדובר בפרשאד לאהותי), תחום עיסוקו המדויק (גרעין, לוויינים או תקשורת), והגורם האחראי לפיצוץ (בצה\"ל הכחישו מעורבות).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://www.aljazeera.com/news/2026/12/20/explosion-near-tehran-kills-two-in-suspected-assassination?traffic_source=rss",
       "published_at": "2026-12-20T14:58:40+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://www.iranintl.com/en/202612206529",
       "published_at": "2026-12-20T14:51:26+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://t.me/abualiexpress/135592",
       "published_at": "2026-12-20T14:49:57+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://en.irna.ir/news/86355316/Two-killed-in-vehicle-explosion-west-of-Tehran",
       "published_at": "2026-12-20T14:20:50+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22104686",
       "published_at": "2026-12-20T13:59:49+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://www.ynet.co.il/news/article/s10f5vr11ql",
       "published_at": "2026-12-20T13:34:00+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://t.me/abualiexpress/135589",
       "published_at": "2026-12-20T13:32:27+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://t.me/lelotsenzura/95421",
       "published_at": "2026-12-20T12:54:32+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://t.me/alexmehacarmel/50609",
       "published_at": "2026-12-20T12:50:13+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://t.me/abualiexpress/135588",
       "published_at": "2026-12-20T12:48:43+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://t.me/alexmehacarmel/50606",
       "published_at": "2026-12-20T11:47:05+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://t.me/abualiexpress/135587",
       "published_at": "2026-12-20T11:42:36+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22103113",
       "published_at": "2026-12-20T11:29:27+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_07a27cacccc130b7",
       "url": "https://t.me/abualiexpress/135585",
       "published_at": "2026-12-20T11:27:07+00:00"
      }
     ],
     "places": [
      {
       "name": "ספאדשת, איראן",
       "lat": 35.6924,
       "lon": 50.8483
      },
      {
       "name": "מלארד, איראן",
       "lat": 35.6668,
       "lon": 50.979
      },
      {
       "name": "אמיראבאד, איראן",
       "lat": 35.8903,
       "lon": 47.2971
      }
     ]
    },
    {
     "id": "IRAN-12201548-02",
     "title": "הצהרת תמיכה של מנהיג חזבאללה באיראן בעקבות סדרי עדיפויות בהסכמים",
     "summary": "מזכ\"ל חזבאללה, נעים קאסם, הודה להנהגת איראן על תמיכתה בהתנגדות הלבנונית וציין כי טהראן הציבה את לבנון בעדיפות עליונה בכל הסכם אפשרי מול ארצות הברית.",
     "axis": "איראן - חזבאללה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T14:41:34+00:00",
     "last_update_at": "2026-12-20T14:41:34+00:00",
     "what_is_not_verified": "לא מאומת האם מתנהל משא ומתן פעיל על הסכם מול ארצות הברית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86355325/Hezbollah-chief-thanks-Iran-for-its-support-for-Lebanon-s-resistance",
       "published_at": "2026-12-20T14:41:34+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      },
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "IRAN-12201548-03",
     "title": "אישור שר הנפט האיראני בפרלמנט על רקע מצור ימי אמריקאי ונזקי מלחמה",
     "summary": "הפרלמנט האיראני אישר את מינויו של חמיד בוורד לשר הנפט, בעוד המדינה מתמודדת עם מצור ימי אמריקאי הפוגע ביצוא ונזקים לתשתיות הפקת הנפט כתוצאה מהעימות עם ארה\"ב.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T08:59:28+00:00",
     "last_update_at": "2026-12-20T10:08:48+00:00",
     "what_is_not_verified": "לא אומתה הצהרת השר כי למעלה מ-80 אחוזים מכושר הייצור ישוקמו תוך 48 שעות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irans-parliament-approves-hamid-bovard-oil-minister",
       "published_at": "2026-12-20T10:08:48+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612205635",
       "published_at": "2026-12-20T08:59:28+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12201548-04",
     "title": "אזהרת הרמטכ\"ל האיראני מפני עימות צבאי מחודש מול ארצות הברית",
     "summary": "מפקד הצבא האיראני, עלי עבדאללהי, הזהיר כי עימות צבאי חדש יעמיד את חיילי ארצות הברית בסכנה חמורה יותר מעימותים קודמים, תוך ציון פגיעה במאגרי התחמושת והציוד האמריקאי.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T05:18:44+00:00",
     "last_update_at": "2026-12-20T08:02:39+00:00",
     "what_is_not_verified": "היקף הנזקים, האבדות ודלדול התחמושת שיוחסו לארה\"ב על ידי הגנרל האיראני.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-182",
       "published_at": "2026-12-20T08:02:39+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irans-military-chief-warns-greater-risk-us-troops-if-war-resumes",
       "published_at": "2026-12-20T05:18:44+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12201548-05",
     "title": "התלקחות מכליות נפט במצרי הורמוז",
     "summary": "חיל הים של משמרות המהפכה מסר כי ארבע מכליות נפט עלו באש עקב פיצוצים בעת ביצוע העברות נפט במצר הורמוז.",
     "axis": "איראן - מצרי הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T08:02:39+00:00",
     "last_update_at": "2026-12-20T08:02:39+00:00",
     "what_is_not_verified": "הגורם המדויק לפיצוצים שהביאו להתלקחות המכליות במצר הורמוז.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-182",
       "published_at": "2026-12-20T08:02:39+00:00"
      }
     ],
     "places": [
      {
       "name": "מצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12201548-06",
     "title": "אזהרת סגן מפקד משמרות המהפכה מפני איומים",
     "summary": "סגן מפקד משמרות המהפכה האיראניים, מוסטפא איסדי, הצהיר כי תגובתה של איראן לכל איום מצד אויביה תהיה תקיפה, נחרצת ומנצחת.",
     "axis": "איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T12:44:46+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T12:44:46+00:00",
     "last_update_at": "2026-12-20T12:44:46+00:00",
     "what_is_not_verified": "אין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86355147/Iran-s-response-to-threats-will-be-strong-decisive-and-victorious",
       "published_at": "2026-12-20T12:44:46+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    }
   ],
   "not_verified": [
    "זהותו המדויקת של המומחה שנהרג בפיצוץ הרכב (פרשאד לאהותי או מנהל פרויקט הלוויין אומיד)",
    "תחום עיסוקו של ההרוג (תקשורת אלחוטית, תעשיית הגרעין או לוויינים)",
    "האחראי לפיצוץ הרכב ליד טהראן",
    "הטענה בדבר שיגור כטב\"ם מאיראן לישראל ביום השבעת הממשלה",
    "הסיבה לפיצוץ ארבע מכליות הנפט במצר הורמוז",
    "יכולתה של איראן לשקם מעל 80% מכושר ייצור הנפט בתוך 48 שעות"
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
     "actor": "איראן",
     "declared": [
      "תגובה תקיפה ונחרצת לכל איום מצד האויבים",
      "מתן עדיפות ללבנון בכל הסכם אפשרי מול ארצות הברית",
      "שיקום מהיר של כושר ייצור הנפט שנפגע בלחימה"
     ],
     "inferred": [
      "הרתעת ארצות הברית מפני חידוש פעולות צבאיות נרחבות",
      "עקיפת המצור הימי האמריקאי לשם המשך יצוא אנרגיה"
     ],
     "forecast": [
      "המשך מאמצים חשאיים לשיקום תשתיות וביסוס הגנה על מדענים ומומחים טכנולוגיים מפני פגיעה נוספת"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "קידום דיאלוג אזורי מול ישראל בנושאי לבנון, סוריה ועזה לצד הסוגיה האיראנית"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי כבד באמצעות מצור ימי וסנקציות לפגיעה בהכנסות משק האנרגיה האיראני",
      "הימנעות מעימות צבאי כולל מחשש לעלויות פוליטיות וכלכליות פנימיות"
     ],
     "forecast": [
      "המשך אכיפת הלחץ הימי והכלכלי לצד בחינת הבנות מוגבלות במזרח התיכון"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הכחשת מעורבות בחיסול המומחה בפרברי טהראן"
     ],
     "inferred": [
      "שאיפה לפתרון קבוע ומתמשך לאיום האיראני ולא בהכרח הפלת המשטר",
      "שימור חופש הפעולה לסיכול תוכניות הגרעין והטכנולוגיה של איראן"
     ],
     "forecast": [
      "המשך המעקב והפעילות הממוקדת נגד מוקדי ידע ואישים מרכזיים בציר האיראני תוך תיאום מדיני עם הממשל האמריקאי"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/20/explosion-near-tehran-kills-two-in-suspected-assassination?traffic_source=rss",
     "accessed_at": "2026-12-20T15:48:17+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612205635",
     "accessed_at": "2026-12-20T15:48:17+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86355147/Iran-s-response-to-threats-will-be-strong-decisive-and-victorious",
     "accessed_at": "2026-12-20T15:48:17+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22103113",
     "accessed_at": "2026-12-20T15:48:17+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-182",
     "accessed_at": "2026-12-20T15:48:17+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135585",
     "accessed_at": "2026-12-20T15:48:17+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50606",
     "accessed_at": "2026-12-20T15:48:17+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95421",
     "accessed_at": "2026-12-20T15:48:17+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/s10f5vr11ql",
     "accessed_at": "2026-12-20T15:48:17+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-20T03:40:45+00:00",
  "changes": {
   "IRAN-12201548-01": {
    "kind": "new"
   },
   "IRAN-12201548-02": {
    "kind": "new"
   },
   "IRAN-12201548-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "השפעת המצור הימי האמריקאי והמלחמה על משק האנרגיה באיראן",
    "score": 1.0
   },
   "IRAN-12201548-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "אזהרות איראניות לארצות הברית מפני חידוש הלחימה",
    "score": 1.0
   },
   "IRAN-12201548-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "פיצוצים ופגיעה בארבע מכליות נפט במצר הורמוז",
    "score": 0.65
   },
   "IRAN-12201548-06": {
    "kind": "possible",
    "prev": "משמרות המהפכה הכריזו על החמרת הפיקוח והצעדים נגד מכליות נפט",
    "score": 0.467
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-20T1557__ukraine-202612201557.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-20T15:57:23+00:00",
   "window": {
    "from": "2026-12-19T15:57:23+00:00",
    "to": "2026-12-20T15:57:23+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612201557"
   },
   "summary": "המלחמה בין רוסיה לאוקראינה מתאפיינת בהסלמה הדדית בתקיפות עומק אסטרטגיות, כאשר כוחות אוקראינה פגעו פגיעה משמעותית בגשר קרים ומנגד רוסיה ממשיכה להפציץ תשתיות אנרגיה וריכוזי אוכלוסין בזפוריז'יה ובקייב. במקביל נרשמת התרחבות של החיכוך לזירת הים השחור עם תקיפת ספינות מסחר בסמוך למים הטריטוריאליים של רומניה החברה בנאט\"ו. בזירה המדינית והבינלאומית ניכרות מחלוקות סביב סיוע כלכלי ושיתוף מודיעין, לצד המשך אספקת מערכות הגנה מערביות לקייב.",
   "fronts": [
    {
     "name": "חצי האי קרים ומצר קרץ'",
     "status": "מתקפה אוקראינית משולבת של כטב\"מים וטילים לעבר גשר קרים שהשביתה את תנועת הרכבות, לצד הפסקות חשמל נרחבות בחצי האי."
    },
    {
     "name": "חזית זפוריז'יה",
     "status": "הפגזות ותקיפות כטב\"מים רוסיות מסיביות יומיומיות על אזורים אזרחיים ומתקני אנרגיה עם עשרות נפגעים."
    },
    {
     "name": "אגן הים השחור",
     "status": "פגיעות כטב\"מים בספינות מסחר אזרחיות סמוך לתעלת סולינה ולחופי רומניה, ויירוט כטב\"ם על ידי מטוסי קרב רומניים."
    },
    {
     "name": "חזית דונבאס (לוהנסק וסלוביאנסק)",
     "status": "תקיפות נגד מתקני חשמל בלוהנסק והתקרבות איטית של כוחות רוסיים לעבר סלוביאנסק במחוז דונצק."
    },
    {
     "name": "העורף באוקראינה (קייב ואודסה)",
     "status": "יירוטים ונפילות שברי כטב\"מים שגרמו לנפגעים ולנזק למבני ציבור, לצד מתיחות ביטחונית פנימית."
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12201557-01",
     "title": "מתקפה משולבת של צבא אוקראינה על גשר קרים",
     "summary": "כוחות הביטחון וההגנה של אוקראינה ביצעו תקיפה נרחבת באמצעות עשרות כטב\"מים וטילי שיוט נגד גשר קרים, אשר פגעה בקשת המסילה והובילה להשבתת תנועת הרכבות.",
     "axis": "חצי האי קרים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T23:47:52+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T23:47:52+00:00",
     "last_update_at": "2026-12-20T15:50:30+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת למבנה הגשר והאם מסילת הרכבת הושמדה לחלוטין או שעדיין עומדת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_f002de2f50d1c29f",
       "url": "https://www.bbc.co.uk/news/articles/cxnvvyqjeldzo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-20T15:50:30+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_f002de2f50d1c29f",
       "url": "https://www.theguardian.com/world/2026/dec/20/ukraine-fresh-attack-kerch-bridge-russia-europe-tensions",
       "published_at": "2026-12-20T15:28:15+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_f002de2f50d1c29f",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/20/8068610/",
       "published_at": "2026-12-20T13:21:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_f002de2f50d1c29f",
       "url": "https://t.me/alexmehacarmel/50603",
       "published_at": "2026-12-20T10:59:38+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_f002de2f50d1c29f",
       "url": "https://t.me/alexmehacarmel/50598",
       "published_at": "2026-12-20T09:11:44+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_f002de2f50d1c29f",
       "url": "https://t.me/alexmehacarmel/50595",
       "published_at": "2026-12-20T00:28:27+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_f002de2f50d1c29f",
       "url": "https://kyivindependent.com/explosions-reported-near-crimean-bridge-amid-suspected-renewed-attack/",
       "published_at": "2026-12-20T00:14:35+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_f002de2f50d1c29f",
       "url": "https://t.me/alexmehacarmel/50593",
       "published_at": "2026-12-19T23:47:52+00:00"
      }
     ],
     "places": [
      {
       "name": "מצר קרץ', קרים",
       "lat": 45.281,
       "lon": 36.5492
      }
     ]
    },
    {
     "id": "UKRAINE-12201557-02",
     "title": "תקיפות כטב\"מים וטילים רוסיים על זפוריז'יה ופגיעה באזרחים",
     "summary": "רוסיה ביצעה שורת תקיפות על מחוז זפוריז'יה, אשר פגעו במרכזי קניות, במבני מגורים וברכבים, וגרמו למותם של אזרחים ולעשרות פצועים.",
     "axis": "חזית זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T01:53:14+00:00",
     "last_update_at": "2026-12-20T14:28:00+00:00",
     "what_is_not_verified": "מספר הנפגעים הכולל המדויק, כאשר בדיווחים שונים נמסר על שניים או שלושה הרוגים ועל מספר פצועים שנע בין בודדים לעשרות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_b8c3e2528884ea89",
       "url": "https://www.ukrinform.net/rubric-ato/4197251-russian-attack-on-zaporizhzhia-kills-two-and-injures-three-damaging-shopping-centres-cars-and-house.html",
       "published_at": "2026-12-20T14:28:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_b8c3e2528884ea89",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/20/8068613/",
       "published_at": "2026-12-20T13:56:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_b8c3e2528884ea89",
       "url": "https://www.ukrinform.net/rubric-ato/4197247-death-toll-from-russian-drone-strike-on-zaporizhzhia-rises-to-three.html",
       "published_at": "2026-12-20T13:33:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_b8c3e2528884ea89",
       "url": "https://kyivindependent.com/russian-attacks-kill-seven-injure-at-least-88-across-ukraine-with-65-wounded-in-zaporizhzhia-oblast-alone/",
       "published_at": "2026-12-20T10:13:04+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_b8c3e2528884ea89",
       "url": "https://kyivindependent.com/russian-airstrikes-kill-3-injure-20-in-zaporizhzhia/",
       "published_at": "2026-12-20T01:53:14+00:00"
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
     "id": "UKRAINE-12201557-03",
     "title": "נפילת שברי כטב\"מים ופגיעה באזרחים בקייב",
     "summary": "מתקפות רוסיות על הבירה קייב הובילו לנפילת שברי כלי טיס בלתי מאוישים ברובע הולוסייבסקי וברובע פודילסקי, ולפציעתם של שני בני אדם.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T14:58:00+00:00",
     "last_update_at": "2026-12-20T14:58:00+00:00",
     "what_is_not_verified": "לא נמסרו פרטים לגבי זהות המטרות המדויקות שאליהן כוונו הכטב\"מים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_7792c3644a85d66a",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/20/8068623/",
       "published_at": "2026-12-20T14:58:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      }
     ]
    },
    {
     "id": "UKRAINE-12201557-04",
     "title": "הגעת מערכת הגנה אווירית נוספת מגרמניה לאוקראינה",
     "summary": "אוקראינה קלטה מערכת הגנה אווירית מתקדמת מסוג איריס-טי שנמסרה במסגרת הסיוע הצבאי מממשלת גרמניה לצורך עיבוי מערך ההגנה.",
     "axis": "סיוע צבאי בינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T14:14:00+00:00",
     "last_update_at": "2026-12-20T14:58:00+00:00",
     "what_is_not_verified": "המיקום הספציפי שבו נפרסה המערכת באוקראינה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_f8fc22381e821f2d",
       "url": "https://www.ukrinform.net/rubric-ato/4197259-zelensky-says-ukraine-has-received-another-irist-system-from-germany.html",
       "published_at": "2026-12-20T14:58:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_f8fc22381e821f2d",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/20/8068615/",
       "published_at": "2026-12-20T14:14:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      }
     ]
    },
    {
     "id": "UKRAINE-12201557-05",
     "title": "הודעה על חבילת סיוע כספי של האיחוד האירופי לאוקראינה",
     "summary": "האיחוד האירופי צפוי להעביר לאוקראינה סיוע תקציבי וביטחוני בהיקף של קרוב לעשרה מיליארד אירו למימון תקציב הביטחון.",
     "axis": "סיוע בינלאומי וכלכלה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T15:09:04+00:00",
     "last_update_at": "2026-12-20T15:29:00+00:00",
     "what_is_not_verified": "מועד ההעברה המדויק בפועל של הכספים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_43d8d37dcb1919a1",
       "url": "https://www.ukrinform.net/rubric-polytics/4197263-zelensky-we-expect-to-receive-nearly-10-billion-in-aid-from-the-european-union.html",
       "published_at": "2026-12-20T15:29:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_43d8d37dcb1919a1",
       "url": "https://kyivindependent.com/zelensky-announces-almost-10-billion-euros-in-eu-aid-to-come-by-end-of-2026/",
       "published_at": "2026-12-20T15:09:04+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      }
     ]
    },
    {
     "id": "UKRAINE-12201557-06",
     "title": "תקיפת כלי שיט מסחריים בים השחור סמוך לרומניה",
     "summary": "נשיא רומניה האשים את רוסיה בתקיפת שלוש ספינות משא מסחריות באמצעות כטב\"מים במימי הים השחור, שתיים מהן בתוך המים הטריטוריאליים של המדינה.",
     "axis": "זירת הים השחור",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T17:22:40+00:00",
     "last_update_at": "2026-12-20T05:48:06+00:00",
     "what_is_not_verified": "גורלו של רב-החובל הנעדר באחת הספינות שנפגעו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383966768",
       "published_at": "2026-12-20T05:48:06+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/20/ukraine-war-briefing-romania-has-no-doubt-russia-is-responsible-for-drone-attacks-on-black-sea",
       "published_at": "2026-12-20T02:20:41+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/ck1wrwzzd1vxo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-19T17:22:40+00:00"
      }
     ],
     "places": [
      {
       "name": "סולינה, רומניה",
       "lat": 45.1558,
       "lon": 29.655
      }
     ]
    },
    {
     "id": "UKRAINE-12201557-07",
     "title": "תקיפות אוקראיניות על תשתיות אנרגיה במחוז לוהנסק",
     "summary": "גורמים רשמיים ברפובליקה העממית של לוהנסק דיווחו על פגיעות בתשתיות חשמל שהותירו עשרות אלפי תושבים ללא אספקה, לצד נפגעים בנפש.",
     "axis": "חזית מזרח אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T11:59:19+00:00",
     "last_update_at": "2026-12-20T12:13:01+00:00",
     "what_is_not_verified": "אמינות הדיווח על זהות התוקפים והיקף הנזק הממשי בשטח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_60772516f1293370",
       "url": "https://tass.com/emergencies/2238483",
       "published_at": "2026-12-20T12:13:01+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "fh_1f2bb2bf2ec07de7",
       "url": "https://tass.com/emergencies/2238481",
       "published_at": "2026-12-20T11:59:19+00:00"
      }
     ],
     "places": [
      {
       "name": "לוהנסק, אוקראינה",
       "lat": 48.5717,
       "lon": 39.2973
      }
     ]
    },
    {
     "id": "UKRAINE-12201557-08",
     "title": "הגשת כתב אישום בגין פיצוץ מכונית תופת שפגע בקצין בכיר בקייב",
     "summary": "שירות הביטחון של אוקראינה הגיש כתב אישום שלא בפניו נגד אזרח יליד רוסיה שנמלט לבלארוס, בחשד שהניח מטען שהרג מפקד צבאי בכיר ואנשים נוספים.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T15:59:59+00:00",
     "last_update_at": "2026-12-19T18:33:48+00:00",
     "what_is_not_verified": "זהותו ושמו המלא של החשוד שלא פורסמו בידי הרשויות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_7ddd2c503611f288",
       "url": "https://www.theguardian.com/world/2026/dec/19/ukraine-charges-man-over-kyiv-car-bomb-that-killed-military-commander",
       "published_at": "2026-12-19T18:33:48+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_7ddd2c503611f288",
       "url": "https://www.bbc.co.uk/news/articles/cm62p2r1109wo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-19T15:59:59+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      }
     ]
    },
    {
     "id": "UKRAINE-12201557-09",
     "title": "התפטרות ולרי זלוז'ני מתפקיד שגריר אוקראינה בבריטניה",
     "summary": "מפקד הצבא האוקראיני לשעבר ולרי זלוז'ני התפטר מתפקידו כשגריר אוקראינה בממלכה המאוחדת, על רקע סקרי דעת קהל שהציגו אותו כיריבו הפוליטי הבולט של זלנסקי.",
     "axis": "מדיני ופוליטיקה פנימית באוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T15:44:06+00:00",
     "last_update_at": "2026-12-19T15:57:23+00:00",
     "what_is_not_verified": "המניעים האישיים הישירים להתפטרות מעבר לדיווח על הסקרים",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/19/ukraine-valerii-zaluzhnyi-resigns-uk-ambassador",
       "published_at": "2026-12-19T15:44:06+00:00"
      }
     ],
     "places": [
      {
       "name": "לונדון, הממלכה המאוחדת",
       "lat": 51.5074,
       "lon": -0.1278
      }
     ]
    }
   ],
   "not_verified": [
    "הטענה הרוסית לפיה שוגר טיל אס-200 שהוסב לטיל בליסטי לעבר מוסקבה",
    "טענת הדיפלומט הרוסי מירושניק על תקיפת מעל 130 אמבולנסים בידי אוקראינה ב-2026",
    "מידת ההרס הסופית של מסילת הרכבת בגשר קרים והאפשרות להמשיך להשתמש בה",
    "הדיווח לפיו סוכנויות מודיעין באירופה מסתירות תוכניות מבצעיות מארצות הברית מחשש להדלפות",
    "קיומה ותוקפה של הפסקת אש ממשית שבירך עליה האפיפיור לאו ה-14"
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
      "השבתת צירי האספקה הלוגיסטיים של הצבא הרוסי בקרים ופגיעה במערכות ההגנה האווירית שלו",
      "הבטחת מימון תקציב הביטחון לשנת 2026 באמצעות סיוע האיחוד האירופי וקליטת מערכות הגנה מתקדמות"
     ],
     "inferred": [
      "שיבוש הרציפות המבצעית של רוסיה באמצעות תקיפות עומק אסטרטגיות כדי לפצות על לחץ בחזית הקרקעית",
      "שמירה על עצמאות תכנונית מול בעלות הברית המערביות לאור תנודות פוליטיות בוושינגטון"
     ],
     "forecast": [
      "המשך מיקוד מאמצי התקיפה בנכסים אסטרטגיים בחצי האי קרים ופגיעה בשרשראות אספקה רוסיות",
      "הגברת הלחץ על מדינות אירופה להאיץ משלוחי תחמושת והגנה אווירית לפני שינויים במדיניות האמריקאית"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "פגיעה בתשתיות אנרגיה ומטרות צבאיות ברחבי אוקראינה לשם פגיעה ביכולת העמידה שלה",
      "בלימת מתקפות הטילים והכטב\"מים האוקראיניים על שטח רוסיה והשטחים שבשליטתה"
     ],
     "inferred": [
      "שחיקת כושר השינוע הימי של סחורות בים השחור והרתעת חברות ספנות משימוש בנמלי אוקראינה",
      "ערעור הנחישות האירופית ותמיכת מדינות המערב בקייב באמצעות יצירת חיכוך בסמוך לגבולות נאט\"ו"
     ],
     "forecast": [
      "החרפת התקיפות על רשת החשמל והאנרגיה האוקראינית במהלך חודשי החורף",
      "המשך ניסיונות יירוט והגנה מוגברים סביב גשר קרים תוך מענה התקפי לעבר ערי המחוז של אוקראינה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cm62p2r1109wo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-20T15:57:23+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/19/ukraine-valerii-zaluzhnyi-resigns-uk-ambassador",
     "accessed_at": "2026-12-20T15:57:23+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/zelensky-announces-almost-10-billion-euros-in-eu-aid-to-come-by-end-of-2026/",
     "accessed_at": "2026-12-20T15:57:23+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/20/8068615/",
     "accessed_at": "2026-12-20T15:57:23+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/emergencies/2238481",
     "accessed_at": "2026-12-20T15:57:23+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50593",
     "accessed_at": "2026-12-20T15:57:23+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4197263-zelensky-we-expect-to-receive-nearly-10-billion-in-aid-from-the-european-union.html",
     "accessed_at": "2026-12-20T15:57:23+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383966768",
     "accessed_at": "2026-12-20T15:57:23+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-20T03:42:20+00:00",
  "changes": {
   "UKRAINE-12201557-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתקפה אוקראינית באמצעות טילים וכטב\"מים על גשר קרים",
    "score": 1.0
   },
   "UKRAINE-12201557-02": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "תקיפות אוויריות רוסיות על יעדים אזרחיים בזפוריז'יה",
    "score": 1.0
   },
   "UKRAINE-12201557-03": {
    "kind": "new"
   },
   "UKRAINE-12201557-04": {
    "kind": "new"
   },
   "UKRAINE-12201557-05": {
    "kind": "new"
   },
   "UKRAINE-12201557-06": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "יירוט כטב\"ם על ידי מטוסי אף-16 רומניים בשמי הים השחור",
    "score": 1.0
   },
   "UKRAINE-12201557-07": {
    "kind": "possible",
    "prev": "תקיפות אוקראיניות על שלוש מטרות תשתית רוסיות בחרסון, דונייצק ורוסטוב",
    "score": 0.467
   },
   "UKRAINE-12201557-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הגשת כתב אישום באוקראינה בגין חיסול מפקד צבאי בקייב",
    "score": 1.0
   },
   "UKRAINE-12201557-09": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "התפטרות ולרי זלוז'ני מתפקיד שגריר אוקראינה בבריטניה",
    "score": 1.0
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-20T1603__north-202612201603.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-20T16:03:34+00:00",
   "window": {
    "from": "2026-12-19T16:03:34+00:00",
    "to": "2026-12-20T16:03:34+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612201603"
   },
   "summary": "המשבר הפוליטי והביטחוני בלבנון החריף בעקבות הפגנות המונים שארגן חיזבאללה בביירות נגד החלטות הממשלה לפרקו מנשקו, אירוע שהידרדר לירי קטלני לעבר תומכיו. במקביל נמשכת נוכחות צה\"ל באזור החיץ בדרום לבנון, לצד לחץ צרפתי ובינלאומי לנסיגה ישראלית מלאה. בזירה הסורית מתקיימים מאמצים דיפלומטיים אמריקניים להנעת שיחות ביטחוניות בין ישראל לסוריה, בד בבד עם חזרת נציגויות אירופיות לדמשק.",
   "fronts": [
    {
     "name": "פנים-לבנון (ממשלת לבנון מול חיזבאללה)",
     "status": "הסלמה פנימית חמורה, עימותים ומחאות רחוב בעקבות ניסיונות הממשלה להגביל את נשק הארגון"
    },
    {
     "name": "דרום לבנון (ישראל מול חיזבאללה)",
     "status": "נוכחות פעילה של כוחות צה\"ל באזור החיץ לצד פעילות הנדסית וביטחונית בשטח"
    },
    {
     "name": "חזית סוריה וישראל",
     "status": "מגעים דיפלומטיים עקיפים לגיבוש הסדר ביטחוני על רקע נוכחות כוחות ישראליים באזורי ביטחון"
    }
   ],
   "events": [
    {
     "id": "NORTH-12201603-01",
     "title": "הפגנת ענק של חיזבאללה במרכז ביירות נגד ממשלת לבנון",
     "summary": "רבבות מתומכי חיזבאללה התאספו בכיכר ריאד א-סולח במרכז ביירות למפגן כוח במחאה על צעדי הממשלה להגבלת פעילות הארגון, פירוק נשקו והעברת תיק משלוח חומרי נפץ למועצה המשפטית.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T02:44:53+00:00",
     "last_update_at": "2026-12-20T15:59:49+00:00",
     "what_is_not_verified": "מספר המפגינים המדויק אינו מאומת ונע בין רבבות למאות אלפים לפי מקורות שונים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_04f56c6eaa7aa9d8",
       "url": "https://www.bbc.co.uk/news/articles/cq3dd9xlz8x9o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-20T15:59:49+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_04f56c6eaa7aa9d8",
       "url": "https://english.almanar.com.lb/article/165407/",
       "published_at": "2026-12-20T14:08:17+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_04f56c6eaa7aa9d8",
       "url": "https://www.aa.com.tr/en/middle-east/thousands-of-hezbollah-supporters-protest-outside-government-hq-in-beirut-/4165153",
       "published_at": "2026-12-20T13:02:20+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_04f56c6eaa7aa9d8",
       "url": "https://www.al-monitor.com/originals/2026/12/two-killed-after-hezbollah-stages-largest-anti-government-rally-yet-beirut",
       "published_at": "2026-12-20T12:46:30+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_04f56c6eaa7aa9d8",
       "url": "https://www.ynet.co.il/news/article/s1c7fbr11xe",
       "published_at": "2026-12-20T11:43:09+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_04f56c6eaa7aa9d8",
       "url": "https://t.me/abualiexpress/135584",
       "published_at": "2026-12-20T11:10:46+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_04f56c6eaa7aa9d8",
       "url": "https://www.al-monitor.com/originals/2026/12/major-beirut-rally-hezbollah-chief-says-protest-movement-has-no-limits",
       "published_at": "2026-12-20T10:30:22+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_04f56c6eaa7aa9d8",
       "url": "https://t.me/abualiexpress/135572",
       "published_at": "2026-12-20T08:21:16+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_04f56c6eaa7aa9d8",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/hezbollah-hold-beirut-rally-chiefs-televised-address-front-pm",
       "published_at": "2026-12-20T02:44:53+00:00"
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
     "id": "NORTH-12201603-02",
     "title": "ירי קטלני לעבר תומכי חיזבאללה בתום ההפגנה בביירות",
     "summary": "אלמונים פתחו באש לעבר מפגינים תומכי חיזבאללה שהתפזרו מהעצרת במרכז הבירה הלבנונית, וכתוצאה מכך נהרגו ונפצעו מספר בני אדם.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T11:43:09+00:00",
     "last_update_at": "2026-12-20T15:55:31+00:00",
     "what_is_not_verified": "זהות היורים והמניע טרם אומתו, וכן קיימת סתירה בדיווחים האם נהרג אדם אחד או שניים ומספר הפצועים המדויק.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135599",
       "published_at": "2026-12-20T15:55:31+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/shots-fired-at-hezbollah-supporters-in-beirut-at-least-1-killed",
       "published_at": "2026-12-20T15:37:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50615",
       "published_at": "2026-12-20T14:49:56+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22104948",
       "published_at": "2026-12-20T14:35:09+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50611",
       "published_at": "2026-12-20T14:06:08+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/two-killed-after-hezbollah-stages-largest-anti-government-rally-yet-beirut",
       "published_at": "2026-12-20T12:46:30+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/s1c7fbr11xe",
       "published_at": "2026-12-20T11:43:09+00:00"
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
     "id": "NORTH-12201603-03",
     "title": "שיחות שרי החוץ של צרפת וישראל בנושא לבנון וסוריה",
     "summary": "שר החוץ הצרפתי נפגש בירושלים עם שר החוץ הישראלי וקרא להסגת כוחות צה\"ל מדרום לבנון ומסוריה, בעוד השר הישראלי הדגיש כי כל הסכם בלבנון ייחתם מול הממשלה ולא מול חיזבאללה.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T13:30:07+00:00",
     "last_update_at": "2026-12-20T15:46:04+00:00",
     "what_is_not_verified": "האם גובשו הבנות מעשיות כלשהן בין הצדדים מעבר להצהרות בעל פה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/french-fm-urges-israel-withdraw-troops-lebanon",
       "published_at": "2026-12-20T15:46:04+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h1erxphbxx",
       "published_at": "2026-12-20T14:24:49+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22104265",
       "published_at": "2026-12-20T13:30:07+00:00"
      }
     ],
     "places": [
      {
       "name": "ירושלים, ישראל",
       "lat": 31.7788,
       "lon": 35.2258
      }
     ]
    },
    {
     "id": "NORTH-12201603-04",
     "title": "מגעים לחידוש המשא ומתן הביטחוני בין ישראל לסוריה",
     "summary": "בארצות הברית נערכים לפגישה בין הנשיא טראמפ לראש הממשלה איזנקוט במטרה לבחון חידוש שיחות להסדר ביטחוני בגבול ישראל וסוריה, כאשר גורמים בדמשק מביעים נכונות מותנית בצעדים בשטח.",
     "axis": "סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T04:38:23+00:00",
     "last_update_at": "2026-12-20T14:43:26+00:00",
     "what_is_not_verified": "קיומם של מגעים ישירים בין ישראל לסוריה ופרטי המתווה הביטחוני המוצע.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/us-cautiously-optimistic-about-resuming-syria-israel-talks/",
       "published_at": "2026-12-20T14:43:26+00:00"
      },
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/syria-israel-negotiations-is-it-time/",
       "published_at": "2026-12-20T13:59:08+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/rubio-says-trump-and-eisenkot-discuss-regional-issues",
       "published_at": "2026-12-20T04:38:23+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12201603-05",
     "title": "פתיחה מחדש של שגרירות פולין בדמשק ושדרוג יחסים דיפלומטיים",
     "summary": "פולין וסוריה סיכמו על שדרוג היחסים הדיפלומטיים לדרג שגרירים ופתיחה מחדש של השגרירות הפולנית בדמשק לאחר סגירה שנמשכה ארבע עשרה שנים.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T13:20:36+00:00",
     "last_update_at": "2026-12-20T14:20:22+00:00",
     "what_is_not_verified": "מועד השלמת חתימת הסכם ההתאגדות העתידי מול האיחוד האירופי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/syria-and-poland-agree-to-upgrade-diplomatic-representation/",
       "published_at": "2026-12-20T14:20:22+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/europe/poland-reopens-embassy-in-damascus-after-closure-of-14-years/4165166",
       "published_at": "2026-12-20T13:20:36+00:00"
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
     "id": "NORTH-12201603-06",
     "title": "ביקור שר החוץ של נפאל אצל פקחי או\"ם פצועים בסוריה ומחאה בקוניטרה",
     "summary": "שר החוץ הנפאלי ביקר אנשי כוח שמירת השלום שנפצעו בתקיפה ישראלית בדרום סוריה, בעוד משפחות של עצורים סורים הפגינו מול מפקדת האו\"ם בקוניטרה בדרישה לשחרורם.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T10:42:48+00:00",
     "last_update_at": "2026-12-20T10:42:48+00:00",
     "what_is_not_verified": "מספר העצורים הסורים המוחזקים בידי ישראל ונסיבות פציעת הפקחים במדויק.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/asia-pacific/nepalese-foreign-minister-visits-un-peacekeepers-wounded-in-israeli-attack-in-southern-syria/4165062",
       "published_at": "2026-12-20T10:42:48+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12201603-07",
     "title": "פעילות צבאית ישראלית ברצועת הביטחון בדרום לבנון",
     "summary": "חיילים ישראלים ביצעו פיצוץ בכפר בדרום לבנון סמוך לעיירה רמיש, הנמצאת בתוך אזור שליטה וביטחון ישראלי שבו מתקיימת שגרת חיים תחת מצור ובידוד.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T09:00:01+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T09:00:01+00:00",
     "last_update_at": "2026-12-20T09:00:01+00:00",
     "what_is_not_verified": "היקף השטח המדויק המוחזק בידי כוחות צה\"ל לאורך הגבול.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_63c576c9cfaaf249",
       "url": "https://www.theguardian.com/world/2026/dec/20/christmas-israeli-occupied-south-lebanon-rmeish",
       "published_at": "2026-12-20T09:00:01+00:00"
      }
     ],
     "places": [
      {
       "name": "רמיש, לבנון",
       "lat": 33.0778,
       "lon": 35.3678
      }
     ]
    }
   ],
   "not_verified": [
    "זהות החמושים שביצעו את הירי לעבר מפגיני חיזבאללה בביירות",
    "מספר הנפגעים הכולל בתקריות הירי בביירות (בין הרוג אחד לשניים, ומספר הפצועים)",
    "מספר המשתתפים המדויק בהפגנת חיזבאללה בכיכר ריאד א-סולח",
    "הפרטים הטכניים והתנאים לחידוש המשא ומתן הביטחוני בין סוריה לישראל",
    "נסיבות הפגיעה בפקחי כוח שמירת השלום הנפאלים בדרום סוריה"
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
     "actor": "חיזבאללה",
     "declared": [
      "ביטול החלטות הממשלה והמועצה המשפטית הפוגעות בפעילותו הצבאית",
      "גירוש שגריר ארצות הברית מלבנון ושמירה על מעמד ההתנגדות"
     ],
     "inferred": [
      "הפעלת לחץ עממי וערעור היציבות הפנימית כדי למנוע את פירוק נשקו",
      "שימור חופש הפעולה הצבאי והברחות האמל\"ח מול צה\"ל ומול מנגנוני המדינה"
     ],
     "forecast": [
      "המשך חסימות צירים והפגנות בביירות תוך הימנעות מעימות ישיר עם צבא לבנון",
      "סיכון גובר לחיכוך עדתי אלים במוקדי חיכוך עירוניים עם גורמים סונים"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "ביסוס מונופול המדינה על החזקת נשק",
      "אכיפת החוק על פעילות צבאית בלתי מורשית והעמדה לדין על הברחות חומרי נפץ"
     ],
     "inferred": [
      "הפגנת ריבונות מול דרישות ארצות הברית והמערב כתנאי לקבלת תמיכה כלכלית ומדינית",
      "בלימת השפעתו של חיזבאללה על מוסדות השלטון והמשפט"
     ],
     "forecast": [
      "ניסיון להכיל את מחאות הרחוב ללא הידרדרות להתנגשות חמושה כוללת של הצבא מול חיזבאללה"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "היעדר כוונה לספח שטחים בלבנון או בסוריה לצד שמירה על אזורי ביטחון למניעת ואקום",
      "הגעה להסכמים מול ממשלת לבנון הלגיטימית ולא מול ארגון חיזבאללה"
     ],
     "inferred": [
      "שמירת חופש פעולה התקפי לסיכול התעצמות צבאית של חיזבאללה בבקעת הלבנון ובדרום",
      "השגת הסדרי ביטחון מחייבים בגבול סוריה בגיבוי אמריקני תוך שימור מרחב החיץ"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות נגד מתקני אמל\"ח ושימור פריסת הכוחות בדרום לבנון ובאזור החיץ בסוריה"
     ]
    },
    {
     "actor": "סוריה",
     "declared": [
      "מוכנות לחידוש המשא ומתן הביטחוני עם ישראל בכפוף לצעדים מוחשיים בשטח",
      "חידוש הקשרים הדיפלומטיים והכלכליים עם מדינות אירופה לצורך שיקום המדינה"
     ],
     "inferred": [
      "שאיפה להביא לנסיגת כוחות צה\"ל מדרום המדינה באמצעות הסדר בתיווך אמריקני",
      "השגת לגיטימציה בינלאומית וסיוע כספי לשיקום תשתיות וקליטת פליטים"
     ],
     "forecast": [
      "התקדמות איטית בשיחות הגישוש מול ישראל לקראת מפגש הפסגה בין מנהיגי ארצות הברית וישראל"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/165407/",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/two-killed-after-hezbollah-stages-largest-anti-government-rally-yet-beirut",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/asia-pacific/nepalese-foreign-minister-visits-un-peacekeepers-wounded-in-israeli-attack-in-southern-syria/4165062",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cq3dd9xlz8x9o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/syria-and-poland-agree-to-upgrade-diplomatic-representation/",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/shots-fired-at-hezbollah-supporters-in-beirut-at-least-1-killed",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/20/christmas-israeli-occupied-south-lebanon-rmeish",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22104265",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/rubio-says-trump-and-eisenkot-discuss-regional-issues",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/french-fm-urges-israel-withdraw-troops-lebanon",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135599",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50611",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/h1erxphbxx",
     "accessed_at": "2026-12-20T16:03:34+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-20T03:46:40+00:00",
  "changes": {
   "NORTH-12201603-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "היערכות חיזבאללה לעצרת ומפגן כוח בביירות מול מטה ראש הממשלה",
    "score": 1.0
   },
   "NORTH-12201603-02": {
    "kind": "new"
   },
   "NORTH-12201603-03": {
    "kind": "new"
   },
   "NORTH-12201603-04": {
    "kind": "new"
   },
   "NORTH-12201603-05": {
    "kind": "new"
   },
   "NORTH-12201603-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "דרישת סוריה ונפאל לחקירת או\"ם עצמאית של הרג משקיפי אונדו\"ף",
    "score": 0.65
   },
   "NORTH-12201603-07": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "תקיפה ישראלית והריגת שני אנשי חיזבאללה בדרום לבנון",
    "score": 0.65
   }
  }
 }
};
