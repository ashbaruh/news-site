/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-04T1932__yemen-202612041932.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-04T19:32:25+00:00",
   "window": {
    "from": "2026-12-03T19:32:25+00:00",
    "to": "2026-12-04T19:32:25+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612041932"
   },
   "summary": "הלחימה בין התנועה החות'ית לבין סעודיה וכוחות הממשלה המוכרת בתימן הסלימה באופן משמעותי, וכוללת חילופי מהלומות עמוקים. החות'ים ירו טילי שיוט לעבר מרכז ריאד ותקפו בסיסים בדרום הממלכה, בעוד הקואליציה וצבא תימן מגבירים את התקיפות האוויריות והקרקעיות באזורי תעז. המערכה גררה משבר הומניטרי חמור של עקירת מאות אלפי תושבים והרחבת מעגל הנפגעים הצבאיים.",
   "fronts": [
    {
     "name": "חזית תימן - סעודיה (עומק הממלכה והגבול הדרומי)",
     "status": "הסלמה אקטיבית הכוללת ירי טילים של החות'ים לריאד ותקיפת בסיסים בעסיר ובג'אזאן"
    },
    {
     "name": "חזית מחוז תעז ולחג' (פנים תימן)",
     "status": "קרבות עזים, הידוק מצור חות'י ותקיפות אוויריות של כוחות הקואליציה"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12041932-01",
     "title": "יירוט טיל ששוגר על ידי החות'ים לעבר ריאד ונפילת שברים במרכז העיר",
     "summary": "הקואליציה בהובלת סעודיה יירטה טיל שיוט ששוגר על ידי החות'ים לעבר הבירה ריאד. שברי היירוט פגעו במגדל משרדים בשכונת אל-עוליה שבמרכז העיר וגרמו לפציעתם של ארבעה בני אדם.",
     "axis": "תימן - סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T17:36:14+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T17:36:14+00:00",
     "last_update_at": "2026-12-04T16:23:23+00:00",
     "what_is_not_verified": "החות'ים טענו שפגעו בשדה התעופה של ריאד ובאתר נוסף, בעוד סעודיה דיווחה על יירוט ונפילת שברים בלבד.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/iran-ready-dialogue-tehran-says-saudi-yemen-trade-strikes",
       "published_at": "2026-12-04T16:23:23+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/interception-over-riyadh-strikes-taiz-hit-yemen-war-rages",
       "published_at": "2026-12-04T07:39:57+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157085",
       "published_at": "2026-12-04T01:02:01+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261203-houthi-rebels-strike-central-riyadh-for-first-time-in-years-long-war",
       "published_at": "2026-12-03T22:39:23+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-they-were-behind-syrian-troop-deaths-saudi-arabia",
       "published_at": "2026-12-03T19:44:32+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthi-attack-hits-downtown-riyadh-first-time-yemen-war",
       "published_at": "2026-12-03T17:36:14+00:00"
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
     "id": "YEMEN-12041932-02",
     "title": "תקיפה חות'ית בדרום סעודיה שבה נהרגו קצינים בכירים מצבא סוריה",
     "summary": "החות'ים תקפו מחנות צבאיים באזורי עסיר וג'אזאן בדרום סעודיה, תקיפה שבה נהרגו ארבעה קצינים סורים בכירים, ביניהם מפקד חיל הים הסורי, ששהו בבסיס כחלק מאימון ימי משותף.",
     "axis": "תימן - סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T19:10:57+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T19:10:57+00:00",
     "last_update_at": "2026-12-04T11:48:19+00:00",
     "what_is_not_verified": "סוריה טענה תחילה כי הקצינים נהרגו בתאונה במהלך אימון, אך גורמים סורים והחות'ים אישרו בהמשך כי מדובר בתקיפה צבאית של החות'ים.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/four-syrian-officers-killed-saudi-arabia-return-damascus",
       "published_at": "2026-12-04T11:48:19+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134721",
       "published_at": "2026-12-04T07:59:47+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-they-were-behind-syrian-troop-deaths-saudi-arabia",
       "published_at": "2026-12-03T19:44:32+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cmwy8161dg59o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-03T19:10:57+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'אזאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      }
     ]
    },
    {
     "id": "YEMEN-12041932-03",
     "title": "הסלמת הלחימה ותקיפות אוויריות במחוז תעז שבתימן",
     "summary": "תקיפות אוויריות פגעו באזורים שבשליטת החות'ים בתימן, בדגש על מחוז תעז, והובילו לנפגעים. במקביל החות'ים מהדקים את המצור סביב העיר תעז והקרבות במקום מחריפים.",
     "axis": "פנים-תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T18:06:28+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T18:06:28+00:00",
     "last_update_at": "2026-12-04T16:23:23+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק בתקיפה האווירית בתעז לא נמסר רשמית.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/iran-ready-dialogue-tehran-says-saudi-yemen-trade-strikes",
       "published_at": "2026-12-04T16:23:23+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/afternoon-recap-7",
       "published_at": "2026-12-04T15:53:53+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/interception-over-riyadh-strikes-taiz-hit-yemen-war-rages",
       "published_at": "2026-12-04T07:39:57+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemen-renewed-fighting-displaces-429000-people-four-months",
       "published_at": "2026-12-03T18:06:28+00:00"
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
     "id": "YEMEN-12041932-04",
     "title": "מבצע צבאי נרחב של כוחות הממשלה נגד יעדים חות'יים",
     "summary": "הכוחות המזוינים של ממשלת תימן הודיעו כי ביצעו 792 פעולות מבצעיות נגד יעדים חות'יים בשעות האחרונות, ונטרלו 81 מפקדים ופעילים של הארגון.",
     "axis": "פנים-תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T15:32:33+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-04T15:32:33+00:00",
     "last_update_at": "2026-12-04T15:32:33+00:00",
     "what_is_not_verified": "היקף הפעולות ומספר הנפגעים מבוססים על הודעת צבא תימן בלבד ללא אימות עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_1a39b76170b1a4b2",
       "url": "https://www.sabanew.net/viewstory/157112",
       "published_at": "2026-12-04T15:32:33+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12041932-05",
     "title": "עקירת מאות אלפי אזרחים בתימן עקב חידוש הלחימה",
     "summary": "היחידה לניהול מחנות עקורים בתימן דיווחה כי מעל 429 אלף בני אדם נעקרו מבתיהם בין אוגוסט לנובמבר עקב חידוש העימותים והמשבר הכלכלי, כאשר מחוזות תעז ולחג' ספגו את הפגיעה הקשה ביותר.",
     "axis": "פנים-תימן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T18:06:28+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T18:06:28+00:00",
     "last_update_at": "2026-12-03T19:32:25+00:00",
     "what_is_not_verified": "הנתונים נמסרו על ידי גוף ניהול העקורים הממשלתי בתימן.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemen-renewed-fighting-displaces-429000-people-four-months",
       "published_at": "2026-12-03T18:06:28+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      },
      {
       "name": "לחג', תימן",
       "lat": 13.0578,
       "lon": 44.8836
      }
     ]
    }
   ],
   "not_verified": [
    "טענת החות'ים על פגיעה ישירה בשדה התעופה של ריאד ובאתר נוסף בעיר",
    "דיווח צבא תימן על חיסול 81 מפקדים ולוחמים חות'יים במאות פעולות",
    "מספר הנפגעים המדויק מתקיפות האוויר במחוז תעז"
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
     "value": 3.2856,
     "unit": "ILS",
     "change_pct": 0.58,
     "source_id": "src_ecb",
     "as_of": "2026-12-04T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "התנועה החות'ית (אנצאר אללה)",
     "declared": [
      "תקיפה ביד ברזל של כל כוח צבאי שלוקח חלק בפעולות נגד תימן לצד סעודיה",
      "פגיעה בריכוזי כוחות עוינים בבסיסי צבא סעודיים ובעומק הממלכה"
     ],
     "inferred": [
      "הפעלת לחץ ישיר על מרכזי השלטון והכלכלה בסעודיה כדי להרתיע מתקיפות בתימן",
      "חיזוק השליטה הקרקעית במחוזות מפתח כמו תעז"
     ],
     "forecast": [
      "המשך ניסיונות שיגור של טילים וכלי טיס בלתי מאוישים לעבר יעדים עירוניים וצבאיים בסעודיה"
     ]
    },
    {
     "actor": "ערב הסעודית והקואליציה",
     "declared": [
      "יירוט והשמדת איומי טילים חות'יים והגנה על שטח הממלכה ואזרחיה"
     ],
     "inferred": [
      "מניעת הישגים צבאיים של החות'ים בתוך תימן וסיכול יכולת השיגור הבליסטית שלהם",
      "שימור הלגיטימציה של ממשלת תימן והגבלת ההשפעה האזורית של החות'ים"
     ],
     "forecast": [
      "המשך מתקפות אוויריות ממוקדות בתימן לצד תגבור מערכי ההגנה האווירית סביב ערי הממלכה"
     ]
    },
    {
     "actor": "צבא תימן (ממשלת עדן)",
     "declared": [
      "פגיעה מסיבית ביכולות ובפיקוד של המיליציה החות'ית"
     ],
     "inferred": [
      "החזרת שטחים שנכבשו ובלימת המצור החות'י על אזורים אסטרטגיים דוגמת תעז"
     ],
     "forecast": [
      "המשך לחימה קרקעית בעצימות גבוהה במחוזות המרכז והדרום"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cmwy8161dg59o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-04T19:32:25+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261203-houthi-rebels-strike-central-riyadh-for-first-time-in-years-long-war",
     "accessed_at": "2026-12-04T19:32:25+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/afternoon-recap-7",
     "accessed_at": "2026-12-04T19:32:25+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/yemen-renewed-fighting-displaces-429000-people-four-months",
     "accessed_at": "2026-12-04T19:32:25+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157112",
     "accessed_at": "2026-12-04T19:32:25+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134721",
     "accessed_at": "2026-12-04T19:32:25+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-04T01:25:06+00:00",
  "changes": {
   "YEMEN-12041932-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעת שברי טיל במגדל משרדים בריאד",
    "score": 1.0
   },
   "YEMEN-12041932-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מותם של קצינים בכירים מסוריה בבסיס בסעודיה",
    "score": 1.0
   },
   "YEMEN-12041932-03": {
    "kind": "new"
   },
   "YEMEN-12041932-04": {
    "kind": "new"
   },
   "YEMEN-12041932-05": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "הסלמת הלחימה והעקירה במחוזות תעיז ולאחג'",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-04T1924__iran-202612041924.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-04T19:24:50+00:00",
   "window": {
    "from": "2026-12-03T19:24:50+00:00",
    "to": "2026-12-04T19:24:50+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612041924"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל מתאפיין בהסלמה צבאית וכלכלית ישירה במקביל לניסיונות גישור דיפלומטיים. כוחות צבא ארה\"ב פועלים לסיכול הנחת מוקשים ימיים איראניים במצר הורמוז ואוכפים מצור ימי ועיצומים כלכליים, בעוד טהרן מזהירה מפני תגובה כנגד מדינות המשתפות פעולה עם המהלך. בישראל נשמרת כוננות גבוהה לאפשרות של מתקפת פתע איראנית לצד דיונים פנימיים על עיתוי פעולה התקפית.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ הפרסי",
     "status": "חיכוך ימי פעיל בעקבות ניסיונות מיקוש איראניים, סיכולים אמריקאיים ואכיפת מצור ימי"
    },
    {
     "name": "הזירה הישראלית-איראנית",
     "status": "כוננות שיא מפני מתקפת פתע ומחלוקת פנימית בישראל על עיתוי תקיפה נגד טהרן"
    },
    {
     "name": "חזית המפרץ (חות'ים מול סעודיה)",
     "status": "הסלמה הכוללת ירי טילים לעבר עיר הבירה ריאד לצד הצעות הפסקת אש מותנות"
    },
    {
     "name": "גבול ישראל-סוריה",
     "status": "סיכול חוליות חמושות באזור החיץ עם חשד למעורבות והכוונה איראנית"
    }
   ],
   "events": [
    {
     "id": "IRAN-12041924-01",
     "title": "סיכול כלי שיט בלתי מאויש איראני במצר הורמוז",
     "summary": "כוחות צבא ארצות הברית השמידו כלי שיט בלתי מאויש של משמרות המהפכה האיראניים שניסה להניח מוקשים ימיים במצר הורמוז, לאחר ששוגר מאזור החוף המרכזי של איראן.",
     "axis": "ארה\"ב-איראן / מצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-04T18:21:19+00:00",
     "last_update_at": "2026-12-04T18:43:36+00:00",
     "what_is_not_verified": "אין אימות עצמאי מעבר להודעת פיקוד המרכז האמריקאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_centcom",
       "url": "https://t.me/abualiexpress/134762",
       "published_at": "2026-12-04T18:43:36+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_centcom",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-hits-second-iranian-sea-drone-week-attempting-mine-hormuz",
       "published_at": "2026-12-04T18:21:19+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12041924-02",
     "title": "אזהרת משמרות המהפכה למדינות המסייעות למצור הימי האמריקאי",
     "summary": "בכיר בחיל הים של משמרות המהפכה הצהיר כי איראן תתייחס למדינות המסייעות למצור הימי של ארצות הברית כרשת אחת ותפעל בהתאם, וטען כי למדינה זכות לתגובה צבאית.",
     "axis": "ארה\"ב-איראן / המפרץ הפרסי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-04T16:18:32+00:00",
     "last_update_at": "2026-12-04T16:18:32+00:00",
     "what_is_not_verified": "זהות המדינות האזוריות שהוגדרו כמסייעות למצור לא פורטה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/irgc-warns-countries-joining-us-blockade-be-treated-single-network",
       "published_at": "2026-12-04T16:18:32+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12041924-03",
     "title": "הצעת תיווך פקיסטנית ושיחות בין פזשכיאן לשריף בטהרן",
     "summary": "ראש ממשלת פקיסטן נועד עם נשיא איראן בטהרן והציע לתווך בין וושינגטון לטהרן ולארח שיחות באסלאמאבאד; נשיא איראן הביע נכונות להידברות אך גינה תקיפות אמריקאיות קודמות.",
     "axis": "דיפלומטיה אזורית / ארה\"ב-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-04T15:46:43+00:00",
     "last_update_at": "2026-12-04T17:19:04+00:00",
     "what_is_not_verified": "האם ארצות הברית תסכים להצעת התיווך הפקיסטנית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86340569/US-behavior-has-fueled-deep-distrust-hatred-among-Iranians",
       "published_at": "2026-12-04T17:19:04+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/pakistans-sharif-and-irans-pezeshkian-hold-talks-tehran",
       "published_at": "2026-12-04T17:10:04+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/pakistan-pm-offers-host-iran-us-talks-islamabad",
       "published_at": "2026-12-04T15:46:43+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/iranian-president-says-iran-ready-dialogue-us",
       "published_at": "2026-12-04T15:46:43+00:00"
      }
     ],
     "places": [
      {
       "name": "טהרן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12041924-04",
     "title": "התייעצויות ביטחוניות בקריה ומחלוקת על תקיפה באיראן",
     "summary": "בכירי מערכת הביטחון ושר הביטחון קיימו דיונים בנוגע לאיום האיראני, על רקע דיון בצמרת הישראלית באשר לצורך בפעולה דחופה מול עמדת הצבא כי ניתן להמתין עם העיתוי.",
     "axis": "ישראל-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-04T17:26:29+00:00",
     "last_update_at": "2026-12-04T18:52:21+00:00",
     "what_is_not_verified": "תוכן הסקירות המודיעיניות המדויק ופרטי המחלוקת בין הדרג המדיני לצבאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_ynet",
       "url": "https://www.ynet.co.il/news/article/skve00yggql",
       "published_at": "2026-12-04T18:52:21+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_ynet",
       "url": "https://www.ynet.co.il/news/article/sj11uhwle7e",
       "published_at": "2026-12-04T17:26:29+00:00"
      }
     ],
     "places": [
      {
       "name": "תל אביב, ישראל",
       "lat": 32.0853,
       "lon": 34.7818
      }
     ]
    },
    {
     "id": "IRAN-12041924-05",
     "title": "הריגת חוליה חמושה בדרום סוריה וחשד לקשר איראני",
     "summary": "כוחות צה\"ל הרגו שישה חמושים באזור החיץ בדרום סוריה סמוך לגבול; מערכת הביטחון בודקת האם מדובר בחוליה שפעלה בהכוונה איראנית או שמא שויכה לארגון המדינה האסלאמית.",
     "axis": "ישראל-סוריה / ציר איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-04T16:09:05+00:00",
     "last_update_at": "2026-12-04T16:36:36+00:00",
     "what_is_not_verified": "זהות החמושים ושיוכם לאיראן או לדאעש טרם נקבעו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/israeli-military-says-it-killed-six-armed-men-south-syria-buffer-zone",
       "published_at": "2026-12-04T16:36:36+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/defense/article/21997552",
       "published_at": "2026-12-04T16:09:05+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12041924-06",
     "title": "ציון 100 ימים למבצע הבידוד הכלכלי נגד איראן",
     "summary": "שר האוצר של ארצות הברית סקר את תוצאות מבצע הבידוד הכלכלי, וטען לקיצוץ בשכר עובדי הממשל באיראן ושיבושים נרחבים באספקת החשמל בטהרן.",
     "axis": "ארה\"ב-איראן / סנקציות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T19:18:43+00:00",
     "last_update_at": "2026-12-03T19:24:50+00:00",
     "what_is_not_verified": "נתוני הפגיעה הכלכלית המוצגים לא אומתו באופן בלתי תלוי",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134703",
       "published_at": "2026-12-03T19:18:43+00:00"
      }
     ],
     "places": [
      {
       "name": "טהרן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12041924-07",
     "title": "מתקפת טיל של החות'ים לעבר מרכז ריאד",
     "summary": "רשויות סעודיה מסרו כי טיל ששוגר על ידי המורדים החות'ים מתימן יורט מעל ריאד, ושברי יירוט שפגעו במגדל משרדים במרכז העיר גרמו לפציעת ארבעה בני אדם.",
     "axis": "איראן-שלוחות / המפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T22:39:23+00:00",
     "last_update_at": "2026-12-03T22:39:23+00:00",
     "what_is_not_verified": "אין פירוט מלא של היקף הנזק למבנה שנפגע",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261203-houthi-rebels-strike-central-riyadh-for-first-time-in-years-long-war",
       "published_at": "2026-12-03T22:39:23+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, ערב הסעודית",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    }
   ],
   "not_verified": [
    "האם החוליה שסוכלה בדרום סוריה פעלה בשליחות איראן או השתייכה לארגון דאעש",
    "טענות שר הביטחון הישראלי בדבר פיתוח יכולות נשק כימי על גבי טילים באיראן",
    "מידת ההשפעה המדויקת של הסנקציות האמריקאיות על ניתוקי החשמל והקיצוץ בשכר בטהרן",
    "זהות המדינות השכנות שלטענת איראן מסייעות ישירות למצור הימי האמריקאי"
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
     "value": 3.2856,
     "unit": "ILS",
     "change_pct": 0.58,
     "source_id": "src_ecb",
     "as_of": "2026-12-04T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "הסרת המצור הימי והסנקציות הכלכליות שהוטלו על ידי ארצות הברית",
      "נכונות להידברות מדינית תחת תנאי הסכם אסלאמאבאד תוך עמידה על זכותה להגנה עצמית",
      "הרתעת מדינות האזור מפני מתן סיוע למצור הצבאי האמריקאי"
     ],
     "inferred": [
      "שיבוש חופש השיט במצר הורמוז באמצעות מוקשים ימיים להפעלת לחץ נגדי על הכלכלה העולמית",
      "הפעלת ארגונים שלוחים לפגיעה במטרות אזוריות להסטת הלחץ משטחה"
     ],
     "forecast": [
      "המשך ניסיונות נקודתיים לפגוע בנתיבי השיט לצד ניצול ערוצי תיווך אזוריים כמו פקיסטן להקלת המצור"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "שמירה על חופש השיט הבינלאומי במצר הורמוז ומניעת מיקוש ימי",
      "המשך מבצע הבידוד הכלכלי והמצור הימי לשחיקת משאבי המשטר האיראני"
     ],
     "inferred": [
      "הכנעת איראן באמצעות לחץ כלכלי וצבאי רצוף ללא גלישה למערכה יבשתית רחבה",
      "איתות על אפשרות להרחבת התקיפות אם יימשכו הפגיעות בשיט"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות נגד כלי שיט וכלי טיס איראניים שינסו לאתגר את חופש השיט במפרץ"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "שמירה על כוננות עליונה בגבולות מפני ניסיונות פיגוע ומתקפות פתע איראניות",
      "מניעת התבססות של חוליות טרור באזור החיץ בגבול סוריה"
     ],
     "inferred": [
      "היערכות לפעולה התקפית יזומה נגד תשתיות איראניות בתיאום או בהמתנה לתנאים מתאימים",
      "חשש מהסלמה מהירה שתנצל תנאי מזג אוויר ואי-יציבות פוליטית פנימית"
     ],
     "forecast": [
      "שמירה על רמת דריכות גבוהה בצפון לצד המשך הכנות מבצעיות לאפשרות של עימות ישיר מול טהרן"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/israeli-military-says-it-killed-six-armed-men-south-syria-buffer-zone",
     "accessed_at": "2026-12-04T19:24:50+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261203-houthi-rebels-strike-central-riyadh-for-first-time-in-years-long-war",
     "accessed_at": "2026-12-04T19:24:50+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86340569/US-behavior-has-fueled-deep-distrust-hatred-among-Iranians",
     "accessed_at": "2026-12-04T19:24:50+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/defense/article/21997552",
     "accessed_at": "2026-12-04T19:24:50+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/pakistans-sharif-and-irans-pezeshkian-hold-talks-tehran",
     "accessed_at": "2026-12-04T19:24:50+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134703",
     "accessed_at": "2026-12-04T19:24:50+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/sj11uhwle7e",
     "accessed_at": "2026-12-04T19:24:50+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-04T00:40:47+00:00",
  "changes": {
   "IRAN-12041924-01": {
    "kind": "possible",
    "prev": "פיצוץ מיכלית נפט במצר הורמוז",
    "score": 0.467
   },
   "IRAN-12041924-02": {
    "kind": "new"
   },
   "IRAN-12041924-03": {
    "kind": "new"
   },
   "IRAN-12041924-04": {
    "kind": "new"
   },
   "IRAN-12041924-05": {
    "kind": "new"
   },
   "IRAN-12041924-06": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "השבתת נמלים ומצוקה כלכלית באיראן עקב לחץ חיצוני",
    "score": 1.0
   },
   "IRAN-12041924-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "פגיעת טיל וחלקיו בריאד",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-04T1928__ukraine-202612041928.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-04T19:28:55+00:00",
   "window": {
    "from": "2026-12-03T19:28:55+00:00",
    "to": "2026-12-04T19:28:55+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612041928"
   },
   "summary": "הלחימה מתאפיינת בתקיפות אוויריות ממושכות של רוסיה על יעדים אזרחיים ותשתיות בקייב ושימוש גובר בכטב\"מים, בעוד אוקראינה פוגעת בנמלים, שיירות ואתרים בעומק השטח הרוסי ובחצי האי קרים. במקביל נרשמת התמודדות קרקעית בגזרות המזרח והדרום לצד מלחמת מידע חריפה סביב ניסיונות תיווך ומגעים מדיניים. במישור המדיני, חילופי האשמות וקמפיינים תקשורתיים מעמיקים את המתיחות הדיפלומטית בין מוסקבה למדינות אירופה.",
   "fronts": [
    {
     "name": "קייב והעורף האוקראיני",
     "status": "מתקפות אוויריות יומיומיות של רוסיה באמצעות כטב\"מים וטילים לעבר מתקנים אזרחיים ומסחריים, לצד פגיעה במערכות ההגנה האווירית."
    },
    {
     "name": "גזרת קופיאנסק ונהר אוסקיל",
     "status": "לחץ רוסי מתמשך על קווי ההגנה, אולם בעצימות מופחתת בהשוואה לחודשים הקודמים וללא פריצות דרך משמעותיות."
    },
    {
     "name": "הגזרה האולכסנדריבקית (דונצק, זפוריז'יה, דניפרופטרובסק)",
     "status": "סיום מבצע התקפי אוקראיני ממושך שהביא לפי דיווחי צבא אוקראינה להחזרת עשרות יישובים ושטח נרחב."
    },
    {
     "name": "חצי האי קרים והמסדרון היבשתי",
     "status": "שיבוש חמור בנתיבי התנועה עקב פגיעה בגשר קרים, לצד תקיפות אוקראיניות על תשתיות אנרגיה ודלק."
    },
    {
     "name": "העורף הרוסי ואזור הגבול",
     "status": "פיצוצים במתקנים ביטחוניים וגרעיניים ותקיפות כטב\"מים סמוך לגבול ובנמלי הים השחור."
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12041928-01",
     "title": "תקיפת כטב\"ם רוסי במרכז קייב",
     "summary": "שברי כטב\"ם רוסי נפלו בשטח פתוח ברובע שבצ'נקיבסקי שבמרכז קייב ליד בית מרקחת וגרמו נזק לחלונות בניין משרדים ולפציעת אדם אחד.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T18:14:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-04T18:14:00+00:00",
     "last_update_at": "2026-12-04T18:44:15+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_ba89321f1b17d52e",
       "url": "https://kyivindependent.com/russian-drone-hits-central-kyiv-casualties-reported/",
       "published_at": "2026-12-04T18:44:15+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_ba89321f1b17d52e",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/04/8066124/",
       "published_at": "2026-12-04T18:14:00+00:00"
      }
     ],
     "places": [
      {
       "name": "רובע שבצ'נקיבסקי, קייב, אוקראינה",
       "lat": 50.4629,
       "lon": 30.4518
      }
     ]
    },
    {
     "id": "UKRAINE-12041928-02",
     "title": "תקיפה קטלנית על מרכז קניות בקייב",
     "summary": "מתקפה רוסית פגעה במרכז הקניות 'אואזיס' ברובע אובולון שבצפון קייב, ללא אזעקה מוקדמת, והביאה למותם של חמישה בני אדם ולפציעת עשרות.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T09:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T19:15:52+00:00",
     "last_update_at": "2026-12-03T22:21:29+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/ck879rx3ywxxo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-03T22:21:29+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/03/russia-strikes-shopping-centre-attacks-kyiv-ukraine",
       "published_at": "2026-12-03T19:15:52+00:00"
      }
     ],
     "places": [
      {
       "name": "רובע אובולון, קייב, אוקראינה",
       "lat": 50.5148,
       "lon": 30.4988
      }
     ]
    },
    {
     "id": "UKRAINE-12041928-03",
     "title": "פיצוץ קטלני במרכז הגרעין הרוסי בסארוב",
     "summary": "פיצוץ תחמושת במבנה לייצור ראשי קרב קונבנציונליים במרכז הגרעין הלאומי בסארוב גרם למותם של חמישה בני אדם ולפציעת אחד. באוקראינה חוששים שמוסקבה תאשים אותה באירוע כעילה להסלמה.",
     "axis": "העורף הרוסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T21:40:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-04T09:04:29+00:00",
     "last_update_at": "2026-12-04T18:32:00+00:00",
     "what_is_not_verified": "סיבת הפיצוץ והאם הייתה מעורבות של תקיפה אוקראינית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4191852-presidential-office-warns-russia-may-blame-ukraine-for-explosion-at-sarov-nuclear-centre.html",
       "published_at": "2026-12-04T18:32:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/04/8066125/",
       "published_at": "2026-12-04T18:21:00+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/21997155",
       "published_at": "2026-12-04T13:06:50+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/bjjc0lgxqg",
       "published_at": "2026-12-04T09:04:29+00:00"
      }
     ],
     "places": [
      {
       "name": "סארוב, מחוז ניז'ני נובגורוד, רוסיה",
       "lat": 54.9222,
       "lon": 43.3207
      }
     ]
    },
    {
     "id": "UKRAINE-12041928-04",
     "title": "פגיעה בכלי שיט רוסי בנמל טמריוק",
     "summary": "המודיעין הצבאי של אוקראינה דיווח על פגיעה בספינת סיור רוסית מדגם מיראז' ובמתקנים נוספים בנמל טמריוק שבמחוז קרסנודאר.",
     "axis": "הים השחור והעורף הרוסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T16:30:14+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-04T16:30:14+00:00",
     "last_update_at": "2026-12-04T16:30:14+00:00",
     "what_is_not_verified": "היקף הנזק המדויק בפועל מעבר להצהרת המודיעין האוקראיני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4191816-ukraines-military-intelligence-reports-damage-to-russian-patrol-boat-other-targets-in-temryuk-port.html",
       "published_at": "2026-12-04T16:30:14+00:00"
      }
     ],
     "places": [
      {
       "name": "טמריוק, מחוז קרסנודאר, רוסיה",
       "lat": 45.2824,
       "lon": 37.3658
      }
     ]
    },
    {
     "id": "UKRAINE-12041928-05",
     "title": "פגיעה בגשר קרים ושיבוש נתיבי התנועה לחצי האי",
     "summary": "תקיפות אוקראיניות על גשר קרים גרמו להפלת מקטע והשביתו את תנועת כלי הרכב, מה שהוביל להסתמכות מוגברת על מסדרון יבשתי מותקף ומעבורות, לצד משבר דלק וחשמל.",
     "axis": "חצי האי קרים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T19:10:04+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-04T19:10:04+00:00",
     "last_update_at": "2026-12-04T19:10:04+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/04/crimeans-tell-the-bbc-how-life-has-changed-since-ukraine-s-strikes-on-the-crimean-bridge",
       "published_at": "2026-12-04T19:10:04+00:00"
      }
     ],
     "places": [
      {
       "name": "גשר קרים, קרים",
       "lat": 45.2786,
       "lon": 36.5393
      }
     ]
    },
    {
     "id": "UKRAINE-12041928-06",
     "title": "הודעת אוקראינה על סיום מבצע התקפי ושחרור שטחים",
     "summary": "מפקד כוחות הסער המוטסים של אוקראינה הודיע על סיום מבצע של עשרה חודשים בגזרה האולכסנדריבקית, שבו שוחררו לטענתו 37 יישובים ומעל 800 קמ\"ר בשלושה מחוזות.",
     "axis": "דרום ומזרח אוקראינה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-04T12:06:39+00:00",
     "last_update_at": "2026-12-04T12:06:39+00:00",
     "what_is_not_verified": "אימות עצמאי של שחרור כל 37 היישובים והיקף השטח שנתפס",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50154",
       "published_at": "2026-12-04T12:06:39+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז זפוריז'יה, אוקראינה",
       "lat": 46.4609,
       "lon": 34.8643
      }
     ]
    },
    {
     "id": "UKRAINE-12041928-07",
     "title": "טענות אוקראיניות על הרעלת עשרות חיילים בידי סוכנים רוסים",
     "summary": "משטרת אוקראינה חוקרת מקרים שבהם נהרגו 44 אנשי צבא כתוצאה מהרעלה במתאדון, ומעריכה כי צעירות גויסו על ידי המודיעין הרוסי לביצוע המעשים.",
     "axis": "ביטחון פנים באוקראינה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T18:49:10+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-04T18:49:10+00:00",
     "last_update_at": "2026-12-04T18:49:10+00:00",
     "what_is_not_verified": "האם שירותי המודיעין הרוסיים עומדים ישירות מאחורי כל 40 מקרי החקירה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/04/ukrainian-police-suspect-that-some-of-the-44-soldiers-who-died-of-poisoning-were-killed-by-women-some-minors-recruited-by-russian-intelligence",
       "published_at": "2026-12-04T18:49:10+00:00"
      }
     ],
     "places": [
      {
       "name": "חרקיב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      }
     ]
    },
    {
     "id": "UKRAINE-12041928-08",
     "title": "הכחשת תמליל שיחה מזויף וזימון שגרירי בריטניה וצרפת במוסקבה",
     "summary": "רוסיה זימנה את שגרירי צרפת ובריטניה בעקבות מסמך שהופץ ברשת המציג שיחה בין מקרון לברנהאם על המשך המלחמה ומצור על קלינינגרד; לונדון ופריז הכחישו בתוקף וכינו זאת זיוף.",
     "axis": "דיפלומטיה ומלחמה פסיכולוגית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T20:00:46+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T20:00:46+00:00",
     "last_update_at": "2026-12-04T19:22:32+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/04/france-and-britain-say-russia-s-fake-transcript-of-a-call-between-macron-and-burnham-marks-a-new-low-for-the-kremlin",
       "published_at": "2026-12-04T19:22:32+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/04/blogging-platform-medium-suspends-account-that-posted-a-transcript-of-a-fabricated-conversation-between-macron-and-burnham-discussing-a-blockade-of-kaliningrad-and-crimea",
       "published_at": "2026-12-04T19:00:11+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/04/8066126/",
       "published_at": "2026-12-04T18:34:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50169",
       "published_at": "2026-12-04T17:50:05+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hk00k8dxgmx",
       "published_at": "2026-12-04T17:14:10+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/21997694",
       "published_at": "2026-12-04T15:33:43+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/04/ukraine-war-briefing-uk-and-france-ridicule-russias-transcript-of-alleged-call-labelling-it-fake",
       "published_at": "2026-12-04T01:05:22+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/03/russia-transcript-uk-france-ukraine",
       "published_at": "2026-12-03T20:00:46+00:00"
      }
     ],
     "places": [
      {
       "name": "מוסקבה, רוסיה",
       "lat": 55.7505,
       "lon": 37.6175
      }
     ]
    },
    {
     "id": "UKRAINE-12041928-09",
     "title": "התנגשות כטב\"ם ברכב פרטי במחוז בריאנסק",
     "summary": "כטב\"ם מתאבד פגע בשמשה האחורית של רכב לאדה סמוך לגבול אוקראינה במחוז בריאנסק אך לא התפוצץ.",
     "axis": "גבול רוסיה-אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T16:59:01+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-04T16:59:01+00:00",
     "last_update_at": "2026-12-04T16:59:01+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134758",
       "published_at": "2026-12-04T16:59:01+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12041928-10",
     "title": "האטה בפעילות ההתקפית הרוסית בגזרת קופיאנסק",
     "summary": "דובר צבאי אוקראיני דיווח כי כוחות רוסיה ממשיכים ללחוץ באזור נהר אוסקיל ולכיוון קופיאנסק אך רמת הפעילות ההתקפית נמוכה מחודשים קודמים ולא רשמה פריצת דרך.",
     "axis": "חזית חרקיב וקופיאנסק",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T18:58:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-04T18:58:00+00:00",
     "last_update_at": "2026-12-04T18:58:00+00:00",
     "what_is_not_verified": "היקף הדעיכה המדויק של היכולות ההתקפיות של רוסיה בגזרה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4191854-russian-offensive-capabilities-gradually-declining-spox-trehubov-says.html",
       "published_at": "2026-12-04T18:58:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קופיאנסק, מחוז חרקיב, אוקראינה",
       "lat": 49.7133,
       "lon": 37.6142
      }
     ]
    },
    {
     "id": "UKRAINE-12041928-11",
     "title": "תמרוץ מוגבר להפלת כטב\"מי סילון באוקראינה",
     "summary": "משרד ההגנה האוקראיני קבע כי יחידות הגנה אווירית לטווח קצר יקבלו ניקוד מתגמל גבוה פי חמישה על הפלת כטב\"מי סילון מדגמי גראן לעומת כטב\"מי שהאד רגילים.",
     "axis": "ההגנה האווירית האוקראינית",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-04T17:16:10+00:00",
     "last_update_at": "2026-12-04T17:16:10+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-offers-fivefold-reward-points-to-military-units-for-downing-jet-drones/",
       "published_at": "2026-12-04T17:16:10+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12041928-12",
     "title": "קריאה אוקראינית להחרמת מכליות הצי החשאי של רוסיה",
     "summary": "שר החוץ של אוקראינה סיביהה קרא לשותפות הבינלאומיות לא להסתפק בעיכוב מכליות של צי הצללים הרוסי אלא לפעול להחרמתן בבתי משפט.",
     "axis": "הזירה הדיפלומטית והסנקציות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-04T16:14:00+00:00",
     "last_update_at": "2026-12-04T16:14:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4191801-ukraine-calls-on-partners-to-confiscate-russian-shadow-fleet-tankers-through-court-rulings-sybiha.html",
       "published_at": "2026-12-04T16:14:00+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "האם הפיצוץ במתקן הגרעיני בסארוב נגרם כתוצאה מתקיפה של כטב\"ם אוקראיני או מתאונה פנימית",
    "טענת צבא אוקראינה על שחרור מלא של 37 יישובים ויותר מ-800 קמ\"ר בגזרה האולכסנדריבקית",
    "מידת המעורבות הישירה של המודיעין הרוסי בכל 40 תיקי ההרעלה של חיילים אוקראינים",
    "אותנטיות התמליל של שיחת מקרון-ברנהאם (בריטניה וצרפת מכחישות, רוסיה טוענת לאמינות)"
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
     "value": 1.0801,
     "unit": "USD",
     "change_pct": -0.24,
     "source_id": "src_ecb",
     "as_of": "2026-12-04T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "להביא להפסקת אש מיידית וסיום הפלישה הרוסית",
      "לבודד את חצי האי קרים ולפגוע בנתיבי האספקה אליו",
      "להחרים את מכליות צי הצללים הרוסי בהחלטות שיפוטיות"
     ],
     "inferred": [
      "פגיעה בתשתיות ייצור ביטחוניות ואנרגטיות בתוך שטח רוסיה כדי להקשות על המאמץ המלחמתי",
      "קידום מסלול הצטרפות מהיר או מדורג לאיחוד האירופי כעוגן ביטחוני"
     ],
     "forecast": [
      "המשך מיקוד בתקיפות עומק נגד מתקני דלק ונמלים רוסיים",
      "הגברת מאמצי ההגנה האווירית מול חדירת כטב\"מי סילון מהירים"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "דרישה למנוע את התרחבות נאט\"ו והתחמשות אירופה בהתאם לעקרון הביטחון הבלתי ניתן לחלוקה",
      "מיצוי הדין עם מנהיגי המערב בטענה לעידוד הסלמה גרעינית והארכת העימות"
     ],
     "inferred": [
      "הרחקת מדינות אירופה ממעורבות במשא ומתן להסדרה כדי לקדם מתווה ישיר מול ארצות הברית",
      "הפעלת לחץ ממושך על האוכלוסייה האוקראינית באמצעות תקיפות כטב\"מים וטילים על מרכזי ערים"
     ],
     "forecast": [
      "המשך הפצת מבצעי השפעה ודיסאינפורמציה לפילוג בין בעלות הברית המערביות",
      "שימור הלחץ הצבאי בגזרות המזרח במקביל לביצור תשתיות בגבול המערבי"
     ]
    },
    {
     "actor": "בריטניה וצרפת / מדינות אירופה",
     "declared": [
      "השגת שלום צודק ובר-קיימא באוקראינה והפסקת הפגיעה באזרחים",
      "שילוב צוות משא ומתן אירופי בכל סבב שיחות עתידי"
     ],
     "inferred": [
      "הבטחת מעמדן כגורם בלתי נפרד מכל הסדר ביטחוני עתידי ביבשת",
      "הדיפת האשמות והתקפות סייבר ומידע המיוחסות לקרמלין"
     ],
     "forecast": [
      "המשך התיאום ההדוק מול ארצות הברית ואוקראינה לקראת שיחות אפשריות",
      "קידום מנגנונים משפטיים וסנקציות נוספות נגד סחר הנפט הרוסי"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/ck879rx3ywxxo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-04T19:28:55+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/03/russia-transcript-uk-france-ukraine",
     "accessed_at": "2026-12-04T19:28:55+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/21997694",
     "accessed_at": "2026-12-04T19:28:55+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/ukraine-offers-fivefold-reward-points-to-military-units-for-downing-jet-drones/",
     "accessed_at": "2026-12-04T19:28:55+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/04/blogging-platform-medium-suspends-account-that-posted-a-transcript-of-a-fabricated-conversation-between-macron-and-burnham-discussing-a-blockade-of-kaliningrad-and-crimea",
     "accessed_at": "2026-12-04T19:28:55+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/04/8066126/",
     "accessed_at": "2026-12-04T19:28:55+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134758",
     "accessed_at": "2026-12-04T19:28:55+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50169",
     "accessed_at": "2026-12-04T19:28:55+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4191801-ukraine-calls-on-partners-to-confiscate-russian-shadow-fleet-tankers-through-court-rulings-sybiha.html",
     "accessed_at": "2026-12-04T19:28:55+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hk00k8dxgmx",
     "accessed_at": "2026-12-04T19:28:55+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-04T00:43:14+00:00",
  "changes": {
   "UKRAINE-12041928-01": {
    "kind": "possible",
    "prev": "פגיעה במרכז רפואי מדעי לאומי בקייב",
    "score": 0.467
   },
   "UKRAINE-12041928-02": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "מתקפות אוויריות נרחבות על קייב",
    "score": 1.0
   },
   "UKRAINE-12041928-03": {
    "kind": "new"
   },
   "UKRAINE-12041928-04": {
    "kind": "new"
   },
   "UKRAINE-12041928-05": {
    "kind": "new"
   },
   "UKRAINE-12041928-06": {
    "kind": "new"
   },
   "UKRAINE-12041928-07": {
    "kind": "new"
   },
   "UKRAINE-12041928-08": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "פסילת מגעים דיפלומטיים מצד רוסיה עקב תמליל מזויף",
    "score": 1.0
   },
   "UKRAINE-12041928-09": {
    "kind": "new"
   },
   "UKRAINE-12041928-10": {
    "kind": "new"
   },
   "UKRAINE-12041928-11": {
    "kind": "new"
   },
   "UKRAINE-12041928-12": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-04T1936__north-202612041936.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-04T19:36:54+00:00",
   "window": {
    "from": "2026-12-03T19:36:54+00:00",
    "to": "2026-12-04T19:36:54+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "north-202612041936"
   },
   "summary": "הגזרה הצפונית מתאפיינת בחיכוך צבאי מתמשך בדרום סוריה לצד תסיסה פנימית חמורה בלבנון. בדרום סוריה פועל צה\"ל בתוך מרחב האבטחה שמעבר לקו הגבול לסיכול חוליות חמושות המנסות לחדור או לתקוף כוחות ישראליים, בעוד השלטון החדש בדמשק מנסה לשמר את הפסקת האש אך מתעמת דיפלומטית עם איראן בנושאי חובות. במקביל, בלבנון מחריף העימות בין צבא לבנון ומערכת המשפט לבין תומכי חזבאללה בעקבות החרמת משלוחי נשק, דבר המוביל להפגנות אלימות ולשחיקת היציבות הפנימית.",
   "fronts": [
    {
     "name": "דרום סוריה - רמת הגולן",
     "status": "היתקלויות באש וסיכול חוליות חמושות במרחב האבטחה מעבר לגבול"
    },
    {
     "name": "פנים לבנון (ביירות)",
     "status": "מהומות רחוב וחיכוך גובר בין כוחות הביטחון לתומכי חזבאללה סביב סוגיית פירוק הנשק"
    },
    {
     "name": "דמשק - טהראן",
     "status": "מתיחות מדינית ופיננסית פומבית בנוגע להחזר חובות העבר של משטר אסד"
    },
    {
     "name": "טורקיה - סוריה",
     "status": "מעורבות מדינית טורקית בשיקום סוריה ובתמיכה בקהילה הטורקמנית"
    }
   ],
   "events": [
    {
     "id": "NORTH-12041936-01",
     "title": "היתקלות וסיכול חוליית חמושים בדרום סוריה",
     "summary": "כוחות צה\"ל זיהו חוליה של חמושים במרחב האבטחה בדרום סוריה, מול דרום רמת הגולן. מסוקי קרב, טנקים וארטילריה תקפו את החוליה וחיסלו את חבריה. במהלך חילופי האש נפגע כלי טיס בלתי מאויש וכן מסוק קרב ישראלי שנפגע קלות מירי נשק קל ונחת בשלום.",
     "axis": "ישראל-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T12:03:38+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-04T12:03:38+00:00",
     "last_update_at": "2026-12-04T19:04:36+00:00",
     "what_is_not_verified": "האם חוסלו ארבעה או שישה חמושים, והאם השתייכו לארגון דאעש או שפעלו בהכוונה איראנית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25780",
       "published_at": "2026-12-04T17:25:50+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25779",
       "published_at": "2026-12-04T14:52:23+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israel-strikes-infiltrators-south-syria-says-four-dead",
       "published_at": "2026-12-04T19:04:36+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/operation-southern-syria-ends-after-six-suspects-eliminated-israeli",
       "published_at": "2026-12-04T18:57:58+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/defense/article/21997552",
       "published_at": "2026-12-04T16:09:05+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hjyd00ugeqx",
       "published_at": "2026-12-04T15:39:55+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/158947/",
       "published_at": "2026-12-04T14:32:26+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383964564",
       "published_at": "2026-12-04T12:23:34+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/defense/article/21996924",
       "published_at": "2026-12-04T12:07:49+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/bjagjmlemx",
       "published_at": "2026-12-04T12:03:38+00:00"
      }
     ],
     "places": [
      {
       "name": "חיספין, ישראל",
       "lat": 32.8545,
       "lon": 35.7911
      }
     ]
    },
    {
     "id": "NORTH-12041936-02",
     "title": "עימותים והפגנות בביירות בעקבות החרמת משלוח אמצעי לחימה של חזבאללה",
     "summary": "תומכי חזבאללה חסמו צירים מרכזיים בביירות והתעמתו עם כוחות הביטחון הלבנוניים במחאה על העברת תיק משאית חומרי הנפץ שהוחרמה למועצה המשפטית. בעימותים נפצעו חיילים לבנונים מירי זיקוקים, רימונים ואבנים, ובוצעו מעצרים בקרב המפגינים.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-04T13:46:51+00:00",
     "last_update_at": "2026-12-04T18:25:56+00:00",
     "what_is_not_verified": "מספר העצורים המדויק (11 או 13) ומספר הנפגעים הכולל בעימותים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_9f52f7e04f55d902",
       "url": "https://www.newarab.com/news/hezbollah-supporters-block-beirut-roads-over-weapons-case",
       "published_at": "2026-12-04T18:25:56+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_9f52f7e04f55d902",
       "url": "https://t.me/abualiexpress/134760",
       "published_at": "2026-12-04T17:56:01+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_9f52f7e04f55d902",
       "url": "https://english.almanar.com.lb/article/158992/",
       "published_at": "2026-12-04T17:54:35+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_9f52f7e04f55d902",
       "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-supporters-lebanese-troops-face-beirut",
       "published_at": "2026-12-04T17:30:32+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_9f52f7e04f55d902",
       "url": "https://www.aa.com.tr/en/middle-east/5-lebanese-soldiers-injured-13-people-detained-during-beirut-protests-army-says/4148213",
       "published_at": "2026-12-04T16:19:07+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "fh_9f52f7e04f55d902",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/971090/two-lebanese-army-soldiers-injured-by-fireworks-on-salim-salam-street/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971090",
       "published_at": "2026-12-04T13:46:51+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "רחוב סלים סלאם, ביירות, לבנון",
       "lat": 33.879,
       "lon": 35.4952
      },
      {
       "name": "דהר אל-בידר, לבנון",
       "lat": 33.8109,
       "lon": 35.7661
      }
     ]
    },
    {
     "id": "NORTH-12041936-03",
     "title": "הצהרת בכיר חזבאללה על סיום מדיניות ההבלגה",
     "summary": "הבכיר בארגון חזבאללה ופיק צפא נשא נאום שבו הודיע כי הארגון מסיים את שלב הסבלנות האסטרטגית מול צעדי הממשלה הלבנונית, ואיים בפעולות תגובה אם ייפגעו אנשי הארגון או נשקו.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-04T16:13:15+00:00",
     "last_update_at": "2026-12-04T16:53:43+00:00",
     "what_is_not_verified": "הצעדים המעשיים שחזבאללה מתכנן לבצע בעקבות ההצהרה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/158972/",
       "published_at": "2026-12-04T16:53:43+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261204-hezbollah-vows-to-cut-off-the-hand-of-anyone-targeting-its-weapons-during-anti-govt-protests",
       "published_at": "2026-12-04T16:13:15+00:00"
      }
     ],
     "places": [
      {
       "name": "זקאק אל-בלאט, ביירות, לבנון",
       "lat": 33.8929,
       "lon": 35.4984
      }
     ]
    },
    {
     "id": "NORTH-12041936-04",
     "title": "מחלוקת פומבית בין איראן לסוריה על החזר חובות העבר",
     "summary": "שר החוץ של איראן עבאס עראקצ'י דרש מדמשק להשיב חובות כספיים שנצברו בתקופת שלטונו של בשאר אל-אסד, בעוד שר האוצר הסורי מוחמד יסר ברניה הצהיר כי ארצו לא תכבד דרישות תשלום אלו.",
     "axis": "סוריה-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-04T16:40:48+00:00",
     "last_update_at": "2026-12-04T16:40:48+00:00",
     "what_is_not_verified": "הסכום הכולל המדויק של החובות והתביעות הנגדיות של סוריה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/after-propping-dictator-assad-iran-demands-syria-repay-debts",
       "published_at": "2026-12-04T16:40:48+00:00"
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
     "id": "NORTH-12041936-05",
     "title": "פגישת שר הפנים הטורקי עם נציגי הקהילה הטורקמנית הסורית",
     "summary": "שר הפנים הטורקי מוסטפא צ'יפטצ'י קיים פגישה עם התאחדות הטורקמנים של סוריה והצהיר על מחויבותה של טורקיה לשמירה על יציבותה, אחדות שטחה ושיקומה של סוריה.",
     "axis": "סוריה-טורקיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T10:27:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-04T10:27:00+00:00",
     "last_update_at": "2026-12-04T10:27:00+00:00",
     "what_is_not_verified": "צעדים אופרטיביים שסוכמו בפגישה מעבר להצהרות התמיכה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_dailysabah",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.dailysabah.com/politics/turkiye-stresses-syrias-stability-peaceful-future-for-turkmen-community/news",
       "published_at": "2026-12-04T10:27:00+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "זהותם המדויקת ושיוכם הארגוני של החמושים שחוסלו בדרום סוריה (דאעש, מיליציות איראניות או גורמים עצמאיים)",
    "מספר ההרוגים הסופי בתקרית בדרום סוריה (4 או 6 הרוגים)",
    "מי הפיל בפועל את הרחפן בתקרית בסוריה (האם כוחות צה\"ל או הצבא הסורי)",
    "זהות הגורם שירה לעבר כוחות הביטחון הלבנוניים בביירות מעבר למפגינים שנעצרו"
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
     "value": 3.2856,
     "unit": "ILS",
     "change_pct": 0.58,
     "source_id": "src_ecb",
     "as_of": "2026-12-04T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "שמירה על נוכחות מבצעית במרחב האבטחה בדרום סוריה וסיכול כל איום על כוחות צה\"ל והאזרחים",
      "הטלת האחריות המלאה למתרחש בשטח סוריה על המשטר הסורי"
     ],
     "inferred": [
      "מניעת התבססות של גורמי ג'יהאד או שלוחות איראניות לאורך הגבול ברמת הגולן בעקבות נפילת משטר אסד"
     ],
     "forecast": [
      "המשך סיורים ותקיפות מנע ממוקדות באמצעות מסוקים וטנקים מעבר לקו הגבול כדי למנוע התקרבות לגדר"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "מניעת פגיעה בנשק הארגון ובפעיליו וביטול העברת תיק משאית חומרי הנפץ למועצה המשפטית",
      "המשך פעילות ההתנגדות נגד הנוכחות הישראלית בדרום לבנון"
     ],
     "inferred": [
      "שימור מעמדו הצבאי והפוליטי מול לחצי הממשלה הלבנונית לאחר המלחמה עם ישראל"
     ],
     "forecast": [
      "הסלמת צעדי המחאה ברחובות ביירות ושימוש בלחץ עממי עד לפשרה שתמנע העמדה לדין של פעיליו"
     ]
    },
    {
     "actor": "סוריה (משטר אל-שרע)",
     "declared": [
      "שמירה על קו הפסקת האש עם ישראל ומניעת הפרות שעלולות לערער את היציבות",
      "סירוב להחזרת כספים או חובות שנצברו מול איראן ורוסיה בתקופת אסד"
     ],
     "inferred": [
      "ביסוס לגיטימציה שלטונית מול המערב וצמצום ההשפעה האיראנית בשטח המדינה"
     ],
     "forecast": [
      "הידוק שיתוף הפעולה הדיפלומטי והביטחוני עם ארצות הברית ומדינות האזור למניעת גלישה לעימות עם ישראל"
     ]
    },
    {
     "actor": "טורקיה",
     "declared": [
      "תמיכה ביציבותה של סוריה, בשלמותה הטריטוריאלית וברווחת הקהילה הטורקמנית"
     ],
     "inferred": [
      "שמירה על השפעה גיאו-פוליטית עמוקה בעיצוב סוריה שלאחר אסד"
     ],
     "forecast": [
      "המשך מעורבות דיפלומטית וסיוע לשיקום תשתיות תוך חיזוק גורמים מקומיים המקורבים לאנקרה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/158972/",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-supporters-lebanese-troops-face-beirut",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/5-lebanese-soldiers-injured-13-people-detained-during-beirut-protests-army-says/4148213",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    },
    {
     "source_id": "src_dailysabah",
     "url": "https://www.dailysabah.com/politics/turkiye-stresses-syrias-stability-peaceful-future-for-turkmen-community/news",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261204-hezbollah-vows-to-cut-off-the-hand-of-anyone-targeting-its-weapons-during-anti-govt-protests",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/defense/article/21996924",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/lebanon-news/971090/two-lebanese-army-soldiers-injured-by-fireworks-on-salim-salam-street/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971090",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/operation-southern-syria-ends-after-six-suspects-eliminated-israeli",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/after-propping-dictator-assad-iran-demands-syria-repay-debts",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134760",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25779",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383964564",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/bjagjmlemx",
     "accessed_at": "2026-12-04T19:36:54+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-04T01:27:36+00:00",
  "changes": {
   "NORTH-12041936-01": {
    "kind": "new"
   },
   "NORTH-12041936-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנות ועימותים סביב נמל התעופה בביירות",
    "score": 1.0
   },
   "NORTH-12041936-03": {
    "kind": "new"
   },
   "NORTH-12041936-04": {
    "kind": "new"
   },
   "NORTH-12041936-05": {
    "kind": "new"
   }
  }
 }
};
