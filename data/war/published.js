/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-11-29T0049__yemen-202611290049.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-11-29T00:49:42+00:00",
   "window": {
    "from": "2026-11-28T00:49:42+00:00",
    "to": "2026-11-29T00:49:42+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202611290049"
   },
   "summary": "הלחימה בין הקואליציה בהובלת סעודיה לבין תנועת החות'ים החריפה עם מטחי טילים בליסטיים וטילי שיוט שכוונו לעבר ריאד, המחוז המזרחי ומתקני אנרגיה בדרום סעודיה. במקביל, הקואליציה ביצעה גל תקיפות אוויריות נרחב על מטרות חות'יות בצנעא ובמחוזות שונים בתימן, לצד המשך לחימה קרקעית והפגזות בתעז. בגזרה הימית התרחש אירוע השתלטות פיראטית חולף מדרום לתימן, בעוד המצב ההומניטרי בצפון המדינה ממשיך להידרדר לשפל חמור.",
   "fronts": [
    {
     "name": "חזית תימן - סעודיה (עומק סעודיה וגבול דרומי)",
     "status": "הסלמה חדה בירי טילים בליסטיים וטילי שיוט לעבר ערים ותשתיות, מול פעילות יירוט אינטנסיבית של מערכות ההגנה הסעודיות"
    },
    {
     "name": "חזית פנים תימן (צנעא, סעדה ותעז)",
     "status": "תקיפות אוויריות נרחבות של הקואליציה על עמדות ומשגרים, במקביל לחילופי אש והפגזות באזורי מגורים"
    },
    {
     "name": "הזירה הימית (מפרץ עדן ודרום הים האדום)",
     "status": "מתיחות ביטחונית ושיבושי שיט עקב אירועי פיראטיות חמושה סמוך לחופי דרום תימן"
    }
   ],
   "events": [
    {
     "id": "YEMEN-11290049-01",
     "title": "יירוט טיל בליסטי ששוגר לעבר ריאד",
     "summary": "מערכות ההגנה האווירית של הקואליציה בהובלת סעודיה יירטו והשמידו טיל בליסטי ששיגרו החות'ים לעבר הבירה ריאד, לאחר שהופעלה התרעה של ההגנה האזרחית.",
     "axis": "תימן - סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:26:15+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T00:26:15+00:00",
     "last_update_at": "2026-11-29T00:46:13+00:00",
     "what_is_not_verified": "אין אימות עצמאי להשמדת הטיל מעבר להודעת הקואליציה והתרעות ההגנה האזרחית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-ballistic-missile-fired-towards-riyadh",
       "published_at": "2026-11-29T00:46:13+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156678",
       "published_at": "2026-11-29T00:44:20+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-civil-defence-authorities-say-danger-passes-riyadh",
       "published_at": "2026-11-29T00:26:15+00:00"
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
     "id": "YEMEN-11290049-02",
     "title": "יירוט שני טילים בליסטיים מעל המחוז המזרחי והשמדת משגר בסעדה",
     "summary": "הקואליציה יירטה שני טילים בליסטיים ששוגרו לעבר המחוז המזרחי בסעודיה, ובהמשך השמידה פלטפורמת שיגור של החות'ים במחוז סעדה שבתימן.",
     "axis": "תימן - סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T12:27:47+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T12:27:47+00:00",
     "last_update_at": "2026-11-29T00:12:50+00:00",
     "what_is_not_verified": "השמדת כן השיגור בתימן מבוססת על דיווח דובר הקואליציה בלבד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/coalition-says-two-houthi-missiles-downed-over-eastern-province-yemen",
       "published_at": "2026-11-29T00:12:50+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156651",
       "published_at": "2026-11-28T12:27:47+00:00"
      }
     ],
     "places": [
      {
       "name": "סעדה, תימן",
       "lat": 16.9409,
       "lon": 43.763
      }
     ]
    },
    {
     "id": "YEMEN-11290049-03",
     "title": "טענות החות'ים לתקיפות נרחבות נגד תשתיות אנרגיה ושדות תעופה בסעודיה",
     "summary": "החות'ים הכריזו כי תקפו בטווח של 48 שעות את נמל התעופה הבינלאומי בריאד, את בית הזיקוק בג'אזאן ושתי תחנות כוח בדרום-מערב סעודיה.",
     "axis": "תימן - סעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T19:52:26+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T19:52:26+00:00",
     "last_update_at": "2026-11-29T00:26:15+00:00",
     "what_is_not_verified": "מידת הפגיעה בפועל בשדה התעופה ובתחנות הכוח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-civil-defence-authorities-say-danger-passes-riyadh",
       "published_at": "2026-11-29T00:26:15+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-arabia-intercepts-missiles-houthis-claim-attacks",
       "published_at": "2026-11-28T22:32:40+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-they-attacked-riyadh-airport-jazan-refinery-and-two-power",
       "published_at": "2026-11-28T19:52:26+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "ג'אזאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      }
     ]
    },
    {
     "id": "YEMEN-11290049-04",
     "title": "יירוט טיל בליסטי לעבר מתקני התפלה וכוח באל-שוקייק",
     "summary": "ההגנה האווירית הסעודית יירטה טיל בליסטי שכוון לעבר העיירה אל-שוקייק במחוז ג'אזאן, המשמשת מרכז למתקני התפלה וייצור חשמל, ללא נפגעים בנפש.",
     "axis": "תימן - סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T09:02:44+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T09:02:44+00:00",
     "last_update_at": "2026-11-28T22:32:40+00:00",
     "what_is_not_verified": "אין אימות עצמאי להיקף שברי היירוט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-arabia-intercepts-missiles-houthis-claim-attacks",
       "published_at": "2026-11-28T22:32:40+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156661",
       "published_at": "2026-11-28T15:12:46+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-ballistic-missile-fired-towards",
       "published_at": "2026-11-28T14:30:46+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156648",
       "published_at": "2026-11-28T09:40:18+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-attack-kills-two-msf-staff-gaza",
       "published_at": "2026-11-28T09:02:44+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-שוקייק, סעודיה",
       "lat": 17.7218,
       "lon": 42.026
      }
     ]
    },
    {
     "id": "YEMEN-11290049-05",
     "title": "מבצע תקיפות אוויריות נרחב של הקואליציה בתימן",
     "summary": "הקואליציה יצאה למבצע צבאי נגד יעדים חיוניים של החות'ים; דובר צבאי חות'י טען לביצוע 86 תקיפות אוויריות בתוך יממה בצנעא ובמחוזות נוספים שגרמו לנפגעים.",
     "axis": "פנים תימן / קואליציה - חות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T09:02:44+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T09:02:44+00:00",
     "last_update_at": "2026-11-28T22:32:40+00:00",
     "what_is_not_verified": "מספר התקיפות המדויק וזהות הנפגעים בצנעא ובמחוזות האחרים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-arabia-intercepts-missiles-houthis-claim-attacks",
       "published_at": "2026-11-28T22:32:40+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156674",
       "published_at": "2026-11-28T20:09:36+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-forces-carried-out-86-air-strikes-24-hours-houthis",
       "published_at": "2026-11-28T18:59:35+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-attack-kills-two-msf-staff-gaza",
       "published_at": "2026-11-28T09:02:44+00:00"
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
     "id": "YEMEN-11290049-06",
     "title": "חטיפת ספינת משא מסחרית בידי פיראטים סומלים ושחרורה מול חופי תימן",
     "summary": "חמושים סומלים שהגיעו מתימן השתלטו על ספינת המשא מרסה וירגו מדרום-מערב לבלחאף במפרץ עדן, אך מאוחר יותר עזבו את כלי השיט והצוות נותר בטוח.",
     "axis": "מפרץ עדן והים הערבי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T06:30:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T09:02:44+00:00",
     "last_update_at": "2026-11-28T15:12:48+00:00",
     "what_is_not_verified": "זהותם המלאה של החוטפים והנסיבות המדויקות של נטישת הספינה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/armed-individuals-exit-ship-off-yemen-with-crew-safe/",
       "published_at": "2026-11-28T15:12:48+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/somali-pirates-hijack-uae-ship-yemen-security-officials",
       "published_at": "2026-11-28T14:58:22+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/armed-group-boards-cargo-ship-yemen-and-takes-control-ukmto-says",
       "published_at": "2026-11-28T12:49:42+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-attack-kills-two-msf-staff-gaza",
       "published_at": "2026-11-28T09:02:44+00:00"
      }
     ],
     "places": [
      {
       "name": "בלחאף, תימן",
       "lat": 14.0044,
       "lon": 48.1763
      }
     ]
    },
    {
     "id": "YEMEN-11290049-07",
     "title": "פציעת אזרחים בהפגזות בתעז",
     "summary": "ארבעה אזרחים נפצעו בעקבות הפגזת אזורי מגורים בעיר תעז בידי כוחות החות'ים, במקביל לדיווחים על עשרות הפרות באזור.",
     "axis": "פנים תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T10:06:03+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T10:06:03+00:00",
     "last_update_at": "2026-11-28T21:18:49+00:00",
     "what_is_not_verified": "היקף הנפגעים ומספר ההפרות המדויק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156676",
       "published_at": "2026-11-28T21:18:49+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156649",
       "published_at": "2026-11-28T10:06:03+00:00"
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
     "id": "YEMEN-11290049-08",
     "title": "התרעה על החרפת משבר הרעב והמגבלות על סיוע בצפון תימן",
     "summary": "בכירי ארגוני סיוע בינלאומיים התריעו כי מיליוני אזרחים באזורי שליטת החות'ים סובלים מרעב קשה בעקבות הגבלות תנועה, מעצר עובדי או\"ם ומחסור תקציבי חמור.",
     "axis": "פנים תימן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T14:30:28+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T14:30:28+00:00",
     "last_update_at": "2026-11-28T17:31:25+00:00",
     "what_is_not_verified": "המספר הכולל המדויק של הנזקקים הסובלים מרעב קיצוני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/millions-starving-yemens-north-ngo-head-says",
       "published_at": "2026-11-28T17:31:25+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/millions-yemenis-north-being-starved-houthis-ngo",
       "published_at": "2026-11-28T15:46:10+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/millions-starving-yemens-north-ngo-head-tells-afp",
       "published_at": "2026-11-28T14:30:28+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    }
   ],
   "not_verified": [
    "טענת החות'ים לפגיעה ממשית בשדה התעופה הבינלאומי בריאד",
    "מספר התקיפות המדויק של מטוסי הקואליציה בצנעא (נטען 86 תקיפות)",
    "היקף הנפגעים האזרחיים כתוצאה מהתקיפות האוויריות בצנעא",
    "מידת הנזק המדויקת למתקני האנרגיה והתפלת המים באל-שוקייק ובג'אזאן",
    "המספר המדויק של נפגעים והפרות צבאיות בתעז במהלך 72 השעות שדווחו"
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
     "value": 3.3094,
     "unit": "ILS",
     "change_pct": -0.54,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים (אנצאר אללה)",
     "declared": [
      "פגיעה בנמלי תעופה, בתי זיקוק ותחנות כוח בתוך שטח סעודיה כמענה ללחימה",
      "המשך המערכה הצבאית נגד כוחות הקואליציה"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי ומורלי על סעודיה באמצעות איום על תשתיות לאומיות קריטיות",
      "שימור כוח ההרתעה והשליטה בשטח בצפון תימן למרות המצוקה האזרחית"
     ],
     "forecast": [
      "המשך ניסיונות שיגור של טילים וכלי טיס בלתי מאוישים לעבר יעדים בעומק סעודיה",
      "החרפת החיכוך המקומי בתימן והמשך פעולות דיכוי והגבלת ארגונים בינלאומיים"
     ]
    },
    {
     "actor": "הקואליציה בהובלת סעודיה וממשלת תימן",
     "declared": [
      "הגנה על שטח סעודיה, תושביה ותשתיותיה האזרחיות מפני תקיפות",
      "השמדת מקורות ויכולות צבאיות חיוניות של החות'ים כולל מערכי שיגור"
     ],
     "inferred": [
      "מניעת הישגים אסטרטגיים מהחות'ים ופגיעה ישירה במאגרי הנשק והפיקוד שלהם בצנעא ובסעדה",
      "הפחתת הנטל הכלכלי והביטחוני של חידוש האש על פרויקטים לאומיים"
     ],
     "forecast": [
      "הגברת קצב הסיכולים הממוקדים ותקיפות אוויריות נגד מתקני שיגור ומחסנים בתימן",
      "תגובות צבאיות תקיפות לכל ניסיון פגיעה בריכוזי אוכלוסין או במתקני אנרגיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/11/millions-starving-yemens-north-ngo-head-tells-afp",
     "accessed_at": "2026-11-29T00:49:42+00:00"
    },
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/armed-individuals-exit-ship-off-yemen-with-crew-safe/",
     "accessed_at": "2026-11-29T00:49:42+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/millions-yemenis-north-being-starved-houthis-ngo",
     "accessed_at": "2026-11-29T00:49:42+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/millions-starving-yemens-north-ngo-head-says",
     "accessed_at": "2026-11-29T00:49:42+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/156649",
     "accessed_at": "2026-11-29T00:49:42+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-28T08:26:38+00:00",
  "changes": {
   "YEMEN-11290049-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "יירוט כלי טיס בלתי מאויש ששוגר לעבר ריאד",
    "score": 1.0
   },
   "YEMEN-11290049-02": {
    "kind": "new"
   },
   "YEMEN-11290049-03": {
    "kind": "new"
   },
   "YEMEN-11290049-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "יירוט טיל שיוט חות'י ששוגר לעבר ריאד",
    "score": 0.65
   },
   "YEMEN-11290049-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות אוויריות של הקואליציה בצנעא ובמחוז אל-בידא",
    "score": 1.0
   },
   "YEMEN-11290049-06": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "השתלטות חמושים על אוניית משא סמוך לחופי תימן",
    "score": 0.65
   },
   "YEMEN-11290049-07": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "תקיפות והפגזות חות'יות באזור תעז",
    "score": 0.817
   },
   "YEMEN-11290049-08": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-11-28T1824__iran-202611281824.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-11-28T18:24:34+00:00",
   "window": {
    "from": "2026-11-27T18:24:34+00:00",
    "to": "2026-11-28T18:24:34+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202611281824"
   },
   "summary": "העימות הצבאי והכלכלי בין ארצות הברית וישראל לבין איראן מחריף בנתיבי השיט, בגבולות היבשתיים ובזירה הכלכלית. כוחות אמריקניים אוכפים מצור ימי ותוקפים כלי שיט במפרץ, בעוד טהראן מגיבה ביירוטי כטב\"מים במצר הורמוז ומאיימת לשבור את ההסגר. במקביל, ישראל וארצות הברית מהדקות את התיאום המבצעי להגנה ולהתקפה על רקע שחיקה כלכלית כבדה ופגיעה בתשתיות באיראן.",
   "fronts": [
    {
     "name": "מצר הורמוז ומפרץ עומאן",
     "status": "אכיפת מצור ימי אמריקני על יצוא מאיראן, תקיפת כלי שיט ויירוטי כטב\"מים הדדיים"
    },
    {
     "name": "גבול איראן-עיראק",
     "status": "לחץ אמריקני לחסימת נתיבי סחר והברחות, מלווה באזהרות חריפות מצד טהראן לבגדאד"
    },
    {
     "name": "הזירה האווירית וההגנתית בישראל",
     "status": "תיאום צבאי הדוק עם פיקוד המרכז האמריקני והיערכות לאפשרות של מתקפת מנע ופריסת סוללות הגנה"
    },
    {
     "name": "זירת חצי האי ערב והמפרץ",
     "status": "שיגורי טילים של שלוחות איראניות מתימן לעבר מטרות תשתית סעודיות ויירוטם"
    }
   ],
   "events": [
    {
     "id": "IRAN-11281824-01",
     "title": "פגיעה אמריקנית בספינת משא שניסתה לחרוג מהמצור הימי על איראן",
     "summary": "כוחות צבא ארצות הברית השביתו במפרץ עומאן כלי שיט מסחרי שהפליג תחת דגל פלאו לאחר שיצא מנמל בנדר עבאס, בטענה להפרת המצור הימי.",
     "axis": "ארה\"ב-איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-26T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-27T18:36:21+00:00",
     "last_update_at": "2026-11-28T15:15:40+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת שנגרמה לכלי השיט מעבר להשבתתו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95151",
       "published_at": "2026-11-28T15:15:40+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/us-disables-ship-trying-leave-iran-tehran-vows-confront-blockade",
       "published_at": "2026-11-27T18:46:30+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/49967",
       "published_at": "2026-11-27T18:36:21+00:00"
      }
     ],
     "places": [
      {
       "name": "בנדר עבאס, איראן",
       "lat": 27.1842,
       "lon": 56.2893
      },
      {
       "name": "מפרץ עומאן",
       "lat": 24.2138,
       "lon": 58.9846
      }
     ]
    },
    {
     "id": "IRAN-11281824-02",
     "title": "יירוט כלי טיס בלתי מאוישים מעל מצר הורמוז",
     "summary": "הצבא האיראני הודיע כי מערכות ההגנה האווירית שלו הפילו כלי טיס בלתי מאוישים למטרות סיור מעל מימי מצר הורמוז והמפרץ.",
     "axis": "איראן-ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T16:16:39+00:00",
     "last_update_at": "2026-11-28T16:38:19+00:00",
     "what_is_not_verified": "זהות המפעיל של כלי הטיס וראיות פיזיות להפלתם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-it-shot-down-reconnaissance-drone-over-strait-hormuz",
       "published_at": "2026-11-28T16:38:19+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86335039/Iran-shoots-down-another-drone-over-Strait-of-Hormuz",
       "published_at": "2026-11-28T16:16:39+00:00"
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
     "id": "IRAN-11281824-03",
     "title": "הידוק התיאום המבצעי בין צה\"ל לפיקוד המרכז האמריקני",
     "summary": "קצינים בכירים מאגף המבצעים במטכ\"ל ומפיקוד המרכז האמריקני קיימו שיחות ועידה ומפגש בחמ\"ל המבצעים בתל אביב לתיאום מהלכים באזור.",
     "axis": "ישראל-ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T09:51:01+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T09:51:01+00:00",
     "last_update_at": "2026-11-28T09:51:01+00:00",
     "what_is_not_verified": "פרטי הפעולות המתוכננות או יעדי מתקפת מנע אפשרית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383963430",
       "published_at": "2026-11-28T09:51:01+00:00"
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
     "id": "IRAN-11281824-04",
     "title": "דיווחים על פריסת סוללת הגנה אווירית אמריקנית בישראל",
     "summary": "באיראן פורסמו דיווחים המסתמכים על ניתוח מקורות גלויים ותצלומי לוויין על הצבת סוללת הגנה אווירית אמריקנית נוספת באזור עפולה.",
     "axis": "ישראל-ארה\"ב",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T16:12:22+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T16:12:22+00:00",
     "last_update_at": "2026-11-28T16:12:22+00:00",
     "what_is_not_verified": "אימות רשמי של הפריסה מצד ארצות הברית או ישראל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134381",
       "published_at": "2026-11-28T16:12:22+00:00"
      }
     ],
     "places": [
      {
       "name": "עפולה, ישראל",
       "lat": 32.6076,
       "lon": 35.2891
      }
     ]
    },
    {
     "id": "IRAN-11281824-05",
     "title": "יירוט רחפנים סמוך לבסיס חיל האוויר בבריטניה בחשד למעורבות איראנית",
     "summary": "הצבא האמריקני הדף כחצי תריסר רחפנים שהתקרבו לבסיס לייקנהית' בבריטניה, באירוע שנבדק לגביו חשד למעורבות של גורמים איראניים.",
     "axis": "ארה\"ב-איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T06:46:25+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T06:46:25+00:00",
     "last_update_at": "2026-11-28T07:18:23+00:00",
     "what_is_not_verified": "מידת המעורבות האיראנית הישירה בשיגור הרחפנים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/21948646",
       "published_at": "2026-11-28T07:18:23+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/us-military-repelled-drones-uk-airbase-month-ft-reports",
       "published_at": "2026-11-28T06:46:25+00:00"
      }
     ],
     "places": [
      {
       "name": "לייקנהית', בריטניה",
       "lat": 52.4042,
       "lon": 0.5566
      }
     ]
    },
    {
     "id": "IRAN-11281824-06",
     "title": "חיבור מחדש של כור בושהר לרשת החשמל האיראנית",
     "summary": "יחידה מספר אחת בתחנת הכוח הגרעינית בבושהר חוברה מחדש לרשת החשמל הלאומית באיראן לאחר סיום עבודות תחזוקה ובדיקה תקופתיות.",
     "axis": "איראן-גרעין",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T16:18:53+00:00",
     "last_update_at": "2026-11-28T16:18:53+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86335001/Bushehr-nuclear-energy-plant-reconnected-to-national-power-grid",
       "published_at": "2026-11-28T16:18:53+00:00"
      }
     ],
     "places": [
      {
       "name": "בושהר, איראן",
       "lat": 28.9311,
       "lon": 50.8458
      }
     ]
    },
    {
     "id": "IRAN-11281824-07",
     "title": "יירוט טיל בליסטי ששוגר מתימן לעבר שטח ערב הסעודית",
     "summary": "הקואליציה בהובלת ערב הסעודית יירטה טיל בליסטי ששיגרו החות'ים לעבר מתקני אנרגיה והתפלה בעיירה א-שוקייק שבדרום הממלכה.",
     "axis": "שלוחות איראן-המפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T14:30:46+00:00",
     "last_update_at": "2026-11-28T14:30:46+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-ballistic-missile-fired-towards",
       "published_at": "2026-11-28T14:30:46+00:00"
      }
     ],
     "places": [
      {
       "name": "א-שוקייק, ערב הסעודית",
       "lat": 17.7218,
       "lon": 42.026
      }
     ]
    },
    {
     "id": "IRAN-11281824-08",
     "title": "שיקום צנרת גז בשדה דרום פארס לאחר פגיעות מלחמה",
     "summary": "איראן הודיעה על החזרת שלושה צינורות גז לפעילות בשדה הגז דרום פארס בעקבות נזקים שנגרמו בשבועות הראשונים של הלחימה מול ארה\"ב וישראל.",
     "axis": "איראן-ארה\"ב-ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T11:03:43+00:00",
     "last_update_at": "2026-11-28T11:03:43+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/pezeshkian-announces-return-damaged-south-pars-gas-pipelines-production",
       "published_at": "2026-11-28T11:03:43+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום פארס, איראן",
       "lat": 27.4845,
       "lon": 52.6595
      }
     ]
    },
    {
     "id": "IRAN-11281824-09",
     "title": "הטלת עיצומים אמריקניים על חברה טורקית עקב קשרים עם תעופה איראנית",
     "summary": "חברת שירותי קרקע תעופתיים בטורקיה הודיעה על סגירת פעילותה לאחר שארצות הברית הטילה עליה עיצומים בגין מתן שירותים לחברות תעופה מאיראן.",
     "axis": "ארה\"ב-איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T13:44:59+00:00",
     "last_update_at": "2026-11-28T13:44:59+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202611281650",
       "published_at": "2026-11-28T13:44:59+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11281824-10",
     "title": "אזהרה איראנית לעיראק מפני שיתוף פעולה עם הלחץ האמריקני",
     "summary": "יועץ בכיר למנהיג העליון באיראן הזהיר את בגדאד שלא להיענות לדרישות ארצות הברית בנוגע לסגירת מעברי גבול ונתיבי סחר עם איראן.",
     "axis": "איראן-עיראק-ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T11:57:06+00:00",
     "last_update_at": "2026-11-28T16:21:44+00:00",
     "what_is_not_verified": "היקף סגירת המעברים בפועל על ידי ממשלת עיראק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202611284978",
       "published_at": "2026-11-28T16:21:44+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-official-iraq-must-not-become-tool-trump",
       "published_at": "2026-11-28T11:57:06+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות איראן בדבר יירוט כלי טיס בלתי מאוישים מעל מצר הורמוז",
    "דיווחים על פריסת סוללת הגנה אווירית מסוג ת'אאד באזור עפולה",
    "מעורבות איראנית ישירה ברחפנים שהתקרבו לבסיס לייקנהית' בבריטניה",
    "טענת איטליה וכווית על פגיעת כטב\"ם איראני שהביאה למות אזרחים איטלקים"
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
     "value": 3.3094,
     "unit": "ILS",
     "change_pct": -0.54,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "שבירת המצור הימי האמריקני באמצעות שורה של מבצעים צבאיים",
      "שמירה על סגירת מצר הורמוז והגנה על הריבונות במימי המפרץ",
      "מניעת שיתוף פעולה של עיראק עם הסנקציות ומדיניות הסגר האמריקנית"
     ],
     "inferred": [
      "הפחתת הלחץ הכלכלי הפנימי הגובר על ידי פריצת נתיבי סחר",
      "שיקום מהיר של תשתיות אנרגיה חיוניות שנפגעו בלחימה לקראת החורף"
     ],
     "forecast": [
      "המשך ניסיונות להפעלת כוח ימי או הטרדות במצר הורמוז כדי לאלץ את ארה\"ב להקל בסגר",
      "הגברת הלחץ הפוליטי והביטחוני על ממשלת עיראק לשמירת הגבולות פתוחים"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "אכיפת מצור ימי ועיצומים על תנועת סחורות וכלי שיט מאיראן ואליה",
      "בלימת הברחות נפט וסחר לא חוקי בגבולות היבשה של עיראק"
     ],
     "inferred": [
      "חניקת הכלכלה האיראנית כדי להגביל את משאבי המשטר והצבא",
      "חיזוק מערכי ההגנה האווירית של בנות הברית באזור להרתעת טהראן"
     ],
     "forecast": [
      "המשך פגיעה בכלי שיט המפרים את המצור במפרץ עומאן ובמפרץ הפרסי",
      "העמקת הסנקציות על חברות זרות המשתפות פעולה עם תעשיות איראניות"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [],
     "inferred": [
      "שמירה על מוכנות צבאית מרבית לאפשרות של הנחתת מתקפת מנע נגד איראן",
      "תיאום מלא עם פיקוד המרכז של צבא ארה\"ב לצורך מענה מבצעי והגנתי מתואם"
     ],
     "forecast": [
      "המשך היערכות ביטחונית משותפת עם כוחות אמריקניים ועיבוי מערכי ההגנה האווירית"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/11/us-military-repelled-drones-uk-airbase-month-ft-reports",
     "accessed_at": "2026-11-28T18:24:34+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202611284978",
     "accessed_at": "2026-11-28T18:24:34+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86335001/Bushehr-nuclear-energy-plant-reconnected-to-national-power-grid",
     "accessed_at": "2026-11-28T18:24:34+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/usa/article/21948646",
     "accessed_at": "2026-11-28T18:24:34+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-official-iraq-must-not-become-tool-trump",
     "accessed_at": "2026-11-28T18:24:34+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134381",
     "accessed_at": "2026-11-28T18:24:34+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/49967",
     "accessed_at": "2026-11-28T18:24:34+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95151",
     "accessed_at": "2026-11-28T18:24:34+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383963430",
     "accessed_at": "2026-11-28T18:24:34+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-28T00:40:19+00:00",
  "changes": {
   "IRAN-11281824-01": {
    "kind": "possible",
    "prev": "תקיפה והשבתה של אוניית סוחר על ידי צבא ארה\"ב",
    "score": 0.4
   },
   "IRAN-11281824-02": {
    "kind": "new"
   },
   "IRAN-11281824-03": {
    "kind": "new"
   },
   "IRAN-11281824-04": {
    "kind": "new"
   },
   "IRAN-11281824-05": {
    "kind": "new"
   },
   "IRAN-11281824-06": {
    "kind": "new"
   },
   "IRAN-11281824-07": {
    "kind": "new"
   },
   "IRAN-11281824-08": {
    "kind": "new"
   },
   "IRAN-11281824-09": {
    "kind": "new"
   },
   "IRAN-11281824-10": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-11-28T0821__ukraine-202611280821.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-11-28T08:21:21+00:00",
   "window": {
    "from": "2026-11-27T08:21:21+00:00",
    "to": "2026-11-28T08:21:21+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202611280821"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה מתאפיינת בקרבות קרקעיים עזים בעיקר בגזרות קוסטיאנטיניבקה וחוליאיפולה, לצד חילופי מהלומות אוויריות נרחבים. רוסיה ממשיכה לתקוף תשתיות אזרחיות, אנרגיה וערים באוקראינה באמצעות מאות כטב\"מים וטילים, בעוד שאוקראינה מגיבה בתקיפות עומק נגד מתקני אנרגיה ויעדים בתוך רוסיה. במקביל, מתנהלים מגעים מדיניים וחילופי אוכלוסייה מוגבלים, לצד מתיחות גוברת בין קייב לוושינגטון סביב המגעים עם מוסקבה.",
   "fronts": [
    {
     "name": "ציר קוסטיאנטיניבקה (דונצק)",
     "status": "קרבות עזים ולחימה אינטנסיבית"
    },
    {
     "name": "ציר חוליאיפולה (זפוריז'יה)",
     "status": "לחימה פעילה ועימותים קרקעיים מרובים"
    },
    {
     "name": "עורף אוקראינה",
     "status": "ספיגת מתקפות כטב\"מים וטילים רוסיות על יעדי אנרגיה ומבנים עירוניים"
    },
    {
     "name": "עורף רוסיה",
     "status": "יעד לתקיפות כטב\"מים אוקראיניות ממושכות נגד מתקני דלק ותחבורה"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-11280821-01",
     "title": "תקיפת טילים רוסית בחרקיב",
     "summary": "כוחות רוסיים שיגרו מתקפת טילים על מחוז אוסנוביאנסקי בעיר חרקיב בבוקר 28 בנובמבר.",
     "axis": "חרקיב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T08:20:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T08:20:00+00:00",
     "last_update_at": "2026-11-28T08:20:00+00:00",
     "what_is_not_verified": "היקף הנפגעים והנזק המדויק בתקיפה זו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_ukrinform",
       "url": "https://www.ukrinform.net/rubric-ato/4189500-russian-forces-launch-missile-strike-on-kharkiv.html",
       "published_at": "2026-11-28T08:20:00+00:00"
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
     "id": "UKRAINE-11280821-02",
     "title": "סיום פעולות החילוץ בניז'ין לאחר תקיפה קטלנית",
     "summary": "פעולות החילוץ במפעל בניז'ין הסתיימו; מניין ההרוגים עלה לשבעה ונוספו שבעה פצועים. אדם אחד חולץ מההריסות.",
     "axis": "צ'רניהיב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T07:50:00+00:00",
     "last_update_at": "2026-11-28T07:50:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065082/",
       "published_at": "2026-11-28T07:50:00+00:00"
      }
     ],
     "places": [
      {
       "name": "ניז'ין, אוקראינה",
       "lat": 51.0465,
       "lon": 31.8806
      }
     ]
    },
    {
     "id": "UKRAINE-11280821-03",
     "title": "פגיעת כטב\"ם אוקראיני באוטובוס במחוז בריאנסק",
     "summary": "תשעה בני אדם נפצעו כתוצאה מפגיעת כטב\"ם מתאבד של צבא אוקראינה באוטובוס עובדים במחוז בריאנסק ברוסיה.",
     "axis": "עורף רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T07:49:10+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T07:49:10+00:00",
     "last_update_at": "2026-11-28T07:49:10+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/emergencies/2226349",
       "published_at": "2026-11-28T07:49:10+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11280821-04",
     "title": "טענה רוסית ליירוט מאסיבי של כטב\"מים אוקראיניים",
     "summary": "ברוסיה טענו כי יורטו 1,246 כלי טיס בלתי מאוישים אוקראיניים במהלך שעות הלילה.",
     "axis": "עורף רוסיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T07:30:11+00:00",
     "last_update_at": "2026-11-28T07:30:11+00:00",
     "what_is_not_verified": "אמיתות המספר החריג של כלי הטיס שיורטו לכאורה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1393000",
       "published_at": "2026-11-28T07:30:11+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11280821-05",
     "title": "הסרת איסור כניסה להונגריה למפקד אוקראיני",
     "summary": "הונגריה הסירה ממאגרי ההגירה את איסור הכניסה שהוטל על המפקד האוקראיני רוברט ברובדי ('מדיאר').",
     "axis": "דיפלומטיה ויחסי חוץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T07:29:00+00:00",
     "last_update_at": "2026-11-28T07:29:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_magyar_hang",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065081/",
       "published_at": "2026-11-28T07:29:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11280821-06",
     "title": "התנגשויות קרביות בחזית קוסיאנטיניבקה וחוליאיפולה",
     "summary": "נרשמו 146 עימותים קרביים לאורך החזית ב-27 בנובמבר, כאשר הקרבות הקשים ביותר התנהלו בגזרות אלו.",
     "axis": "חזית המזרח והדרום",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T07:21:00+00:00",
     "last_update_at": "2026-11-28T07:21:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189484-war-update-146-clashes-over-past-day-heaviest-fighting-on-kostiantynivka-huliaipole-axes.html",
       "published_at": "2026-11-28T07:21:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קוסטיאנטיניבקה, אוקראינה",
       "lat": 48.5349,
       "lon": 37.6924
      },
      {
       "name": "חוליאיפולה, אוקראינה",
       "lat": 47.6655,
       "lon": 36.2657
      }
     ]
    },
    {
     "id": "UKRAINE-11280821-07",
     "title": "נפגעים בתקיפות רוסיות במחוז דונצק",
     "summary": "ארבעה בני אדם נהרגו ושמונה נפצעו בתקיפות רוסיות בסלוביאנסק, מלוטרניבקה וקרמטורסק.",
     "axis": "דונצק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T07:07:00+00:00",
     "last_update_at": "2026-11-28T07:07:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065080/",
       "published_at": "2026-11-28T07:07:00+00:00"
      }
     ],
     "places": [
      {
       "name": "סלוביאנסק, אוקראינה",
       "lat": 48.8523,
       "lon": 37.6058
      },
      {
       "name": "קרמטורסק, אוקראינה",
       "lat": 48.7389,
       "lon": 37.5844
      },
      {
       "name": "מלוטרניבקה, אוקראינה",
       "lat": 48.6676,
       "lon": 37.5135
      }
     ]
    },
    {
     "id": "UKRAINE-11280821-08",
     "title": "מתקפת כטב\"מים רוסית נרחבת על אוקראינה",
     "summary": "רוסיה שיגרה 162 כטב\"מים. ההגנה האווירית יירטה 141 מהם. פגיעות נרשמו ב-13 אתרים ונפילות שברי יירוט בעוד 7 מקומות.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T06:29:00+00:00",
     "last_update_at": "2026-11-28T07:07:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065080/",
       "published_at": "2026-11-28T07:07:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189482-air-defenses-down-141-of-162-russian-drones-launched-against-ukraine-overnight.html",
       "published_at": "2026-11-28T07:00:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065077/",
       "published_at": "2026-11-28T06:29:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11280821-09",
     "title": "תקיפה רוסית על תחנת כוח במחוז קייב",
     "summary": "כוחות רוסיים תקפו את תחנת המשנה החשמלית זארצ'יה בעיר בילה צרקווה במחוז קייב.",
     "axis": "קייב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T06:44:02+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T06:44:02+00:00",
     "last_update_at": "2026-11-28T06:44:02+00:00",
     "what_is_not_verified": "חומרת הנזק שנגרם לתחנת הכוח בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2226341",
       "published_at": "2026-11-28T06:44:02+00:00"
      }
     ],
     "places": [
      {
       "name": "בילה צרקווה, אוקראינה",
       "lat": 49.797,
       "lon": 30.1158
      }
     ]
    },
    {
     "id": "UKRAINE-11280821-10",
     "title": "פגיעות ואבידות במחוז זפוריז'יה",
     "summary": "הכוחות הרוסיים ביצעו 701 תקיפות נגד 49 יישובים במחוז, וכתוצאה מכך אדם אחד נהרג וחמישה נפצעו.",
     "axis": "זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T03:19:04+00:00",
     "last_update_at": "2026-11-28T06:24:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189470-russians-launch-701-attacks-on-zaporizhzhia-region-in-past-day-one-killed-five-injured.html",
       "published_at": "2026-11-28T06:24:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/nov/28/ukraine-war-briefing-zelenskyy-criticises-trump-for-calling-putin-his-friend-kyiv-deploys-new-laser-weapon",
       "published_at": "2026-11-28T03:19:04+00:00"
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
     "id": "UKRAINE-11280821-11",
     "title": "תקיפת כטב\"מים אוקראינית באופה, בשקורטוסטן",
     "summary": "כוחות אוקראיניים ביצעו תקיפה באמצעות כטב\"מים לעבר העיר אופה ברפובליקה הבשקירית.",
     "axis": "עורף רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T04:48:39+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T04:48:39+00:00",
     "last_update_at": "2026-11-28T04:48:39+00:00",
     "what_is_not_verified": "תוצאות התקיפה והמטרות שנפגעו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/49973",
       "published_at": "2026-11-28T04:48:39+00:00"
      }
     ],
     "places": [
      {
       "name": "אופה, רוסיה",
       "lat": 54.7261,
       "lon": 55.9475
      }
     ]
    },
    {
     "id": "UKRAINE-11280821-12",
     "title": "שריפה סמוך לבית זיקוק במחוז רוסטוב",
     "summary": "מתקפת כטב\"מים אוקראינית פגעה באזור הסמוך לבית הזיקוק בנובושאחטינסק וגרמה לשריפה במקום.",
     "axis": "עורף רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T04:06:01+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T04:06:01+00:00",
     "last_update_at": "2026-11-28T04:06:01+00:00",
     "what_is_not_verified": "מידת הנזק למתקני הזיקוק עצמם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/fire-reported-near-oil-refinery-in-russias-rostov-oblast-amid-ukrainian-drone-attack/",
       "published_at": "2026-11-28T04:06:01+00:00"
      }
     ],
     "places": [
      {
       "name": "נובושאחטינסק, רוסיה",
       "lat": 47.7963,
       "lon": 39.8936
      }
     ]
    },
    {
     "id": "UKRAINE-11280821-13",
     "title": "יירוט מבצעי ראשון באמצעות נשק לייזר אוקראיני",
     "summary": "מערכת לייזר אוקראינית ניסיונית בשם 'בליסק' יירטה בהצלחה כטב\"ם סילוני רוסי.",
     "axis": "לוחמה טכנולוגית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T03:19:04+00:00",
     "last_update_at": "2026-11-28T03:19:04+00:00",
     "what_is_not_verified": "מיקום היירוט והיכולת לפריסה מבצעית רחבה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_brave1",
       "url": "https://www.theguardian.com/world/2026/nov/28/ukraine-war-briefing-zelenskyy-criticises-trump-for-calling-putin-his-friend-kyiv-deploys-new-laser-weapon",
       "published_at": "2026-11-28T03:19:04+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11280821-14",
     "title": "תקיפה אוקראינית על מתקן אנרגיה בסמרה",
     "summary": "כוחות אוקראיניים פגעו במתקן אנרגיה במחוז סמרה ברוסיה.",
     "axis": "עורף רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:11:23+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T00:11:23+00:00",
     "last_update_at": "2026-11-28T00:11:23+00:00",
     "what_is_not_verified": "סוג המתקן המדויק ורמת הפגיעה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/49970",
       "published_at": "2026-11-28T00:11:23+00:00"
      }
     ],
     "places": [
      {
       "name": "סמרה, רוסיה",
       "lat": 53.1956,
       "lon": 50.1015
      }
     ]
    },
    {
     "id": "UKRAINE-11280821-15",
     "title": "פגיעה במוסדות חינוך בקרמנצ'וק",
     "summary": "מתקפת כטב\"מים רוסית פגעה בשני מוסדות חינוך במרכז קרמנצ'וק ופצעה ארבעה בני אדם, בהם שלושה ילדים.",
     "axis": "פולטבה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-27T22:13:00+00:00",
     "last_update_at": "2026-11-27T22:13:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-drone-attack-on-kremenchuk-injures-4-including-3-children/",
       "published_at": "2026-11-27T22:13:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קרמנצ'וק, אוקראינה",
       "lat": 49.0929,
       "lon": 33.4308
      }
     ]
    },
    {
     "id": "UKRAINE-11280821-16",
     "title": "ריינמטאל שוקלת לבטל הקמת מפעל תחמושת באוקראינה",
     "summary": "מנכ\"ל החברה הגרמנית ריינמטאל ציין כי החברה עלולה לסגת מתוכניתה עקב עיכובים ומכשולים בירוקרטיים.",
     "axis": "סיוע ותעשיות ביטחוניות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T19:24:47+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-27T19:24:47+00:00",
     "last_update_at": "2026-11-27T19:24:47+00:00",
     "what_is_not_verified": "ההחלטה הסופית של החברה בעניין הפרויקט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/rheinmetall-may-drop-plans-to-build-ammunition-plant-in-ukraine-ceo-says/",
       "published_at": "2026-11-27T19:24:47+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11280821-17",
     "title": "ביקורת זלנסקי על התבטאויות טראמפ כלפי פוטין",
     "summary": "וולודימיר זלנסקי מתח ביקורת על נשיא ארה\"ב דונלד טראמפ שכינה את פוטין 'חבר', והשווה את מנהיג רוסיה לאדולף היטלר.",
     "axis": "דיפלומטיה ויחסי חוץ",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-27T10:36:58+00:00",
     "last_update_at": "2026-11-28T03:19:04+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_bbc",
       "url": "https://www.theguardian.com/world/2026/nov/28/ukraine-war-briefing-zelenskyy-criticises-trump-for-calling-putin-his-friend-kyiv-deploys-new-laser-weapon",
       "published_at": "2026-11-28T03:19:04+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_bbc",
       "url": "https://www.bbc.co.uk/news/articles/c820q9wgrpyyo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-11-27T18:00:40+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_bbc",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/21946118",
       "published_at": "2026-11-27T10:36:58+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11280821-18",
     "title": "קידום חקיקה ברוסיה להחמרת ענישה על תיעוד תקיפות",
     "summary": "סנאטורים ברוסיה הגישו הצעת חוק לקביעת עד חמש שנות מאסר בגין הפצת תמונות וסרטונים של תוצאות פגיעות אוקראיניות.",
     "axis": "פנים רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-26T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-27T15:35:14+00:00",
     "last_update_at": "2026-11-27T15:35:14+00:00",
     "what_is_not_verified": "מועד אישור החוק בדומה הרוסית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/11/27/no-reports-no-strikes-russia-s-pro-war-bloggers-slam-proposed-prison-sentences-for-sharing-photos-and-videos-of-ukrainian-attacks",
       "published_at": "2026-11-27T15:35:14+00:00"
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
     "id": "UKRAINE-11280821-19",
     "title": "טענה להקפאת הסיוע הצבאי מצפון קוריאה לרוסיה",
     "summary": "המודיעין הצבאי האוקראיני דיווח כי צפון קוריאה עצרה משלוחי טילים, תחמושת ושיגור כוחות נוספים עקב מחלוקת דיפלומטית.",
     "axis": "יחסים צבאיים בין-לאומיים",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-27T15:09:05+00:00",
     "last_update_at": "2026-11-27T15:09:05+00:00",
     "what_is_not_verified": "אישור רשמי ממוסקבה או פיונגיאנג על הקפאת היחסים הצבאיים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_hur",
       "url": "https://meduza.io/en/feature/2026/11/27/ukrainian-intelligence-says-north-korea-has-stopped-sending-troops-and-missiles-to-russia",
       "published_at": "2026-11-27T15:09:05+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11280821-20",
     "title": "ביצוע חילופי אזרחים בין רוסיה לאוקראינה",
     "summary": "23 אזרחים הוחזרו לאוקראינה ו-20 אזרחים הועברו לרוסיה בחסות הצלב האדום במעבר הגבול נוביה הוטה בבלארוס.",
     "axis": "הומניטרי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-27T12:50:12+00:00",
     "last_update_at": "2026-11-27T12:50:12+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_belta",
       "url": "https://t.me/alexmehacarmel/49960",
       "published_at": "2026-11-27T12:50:12+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת רוסיה ליירוט של 1,246 כטב\"מים אוקראיניים בלילה אחד",
    "טענת המודיעין האוקראיני לפיה צפון קוריאה השעתה את משלוחי הטילים והכוחות לרוסיה",
    "פרטי ומיקום היירוט בלייזר של כטב\"ם סילוני על ידי מערכת בליסק האוקראינית",
    "היקף הנזק המדויק שנגרם לבית הזיקוק בנובושאחטינסק ולתחנת הכוח בסמרה"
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
     "value": 1.0957,
     "unit": "USD",
     "change_pct": -0.16,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "בלימת התוקפנות הרוסית ויירוט מתקפות אוויריות נגד ריכוזי אוכלוסין ותשתיות",
      "הגברת הלחץ הבינלאומי והאמריקאי על מוסקבה ודחיית כל פיוס ללא תנאים"
     ],
     "inferred": [
      "פגיעה בשרשראות האספקה ומתקני הנפט ברוסיה כדי לשחוק את יכולת ניהול המלחמה של מוסקבה",
      "פיתוח מואץ של מערכות נשק טכנולוגיות כגון לייזר כדי להתמודד עם המחסור במיירטים"
     ],
     "forecast": [
      "המשך מאמץ ההגנה האווירית לקראת החורף והחרפת המאמץ לפגוע במתקנים אסטרטגיים בעומק רוסיה"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "השמדת מתקני אנרגיה ודלק של אוקראינה",
      "סיכול תקיפות טרור וחבלה אוקראיניות בעורף הרוסי"
     ],
     "inferred": [
      "הפעלת לחץ כבד על תושבי אוקראינה והכלכלה שלה באמצעות פגיעה שיטתית במערך החשמל והחימום",
      "הסתרת פגיעות בעורף באמצעות ענישה פלילית על הפצת תיעודים ברשת"
     ],
     "forecast": [
      "המשך מתקפות הלחץ האוויריות המאסיביות על יעדי אנרגיה לפני ירידת הטמפרטורות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/c820q9wgrpyyo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-11-28T08:21:21+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/nov/28/ukraine-war-briefing-zelenskyy-criticises-trump-for-calling-putin-his-friend-kyiv-deploys-new-laser-weapon",
     "accessed_at": "2026-11-28T08:21:21+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/21946118",
     "accessed_at": "2026-11-28T08:21:21+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/rheinmetall-may-drop-plans-to-build-ammunition-plant-in-ukraine-ceo-says/",
     "accessed_at": "2026-11-28T08:21:21+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1393000",
     "accessed_at": "2026-11-28T08:21:21+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/feature/2026/11/27/ukrainian-intelligence-says-north-korea-has-stopped-sending-troops-and-missiles-to-russia",
     "accessed_at": "2026-11-28T08:21:21+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065077/",
     "accessed_at": "2026-11-28T08:21:21+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/defense/2226341",
     "accessed_at": "2026-11-28T08:21:21+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/49960",
     "accessed_at": "2026-11-28T08:21:21+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4189470-russians-launch-701-attacks-on-zaporizhzhia-region-in-past-day-one-killed-five-injured.html",
     "accessed_at": "2026-11-28T08:21:21+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-27T19:37:41+00:00",
  "changes": {
   "UKRAINE-11280821-01": {
    "kind": "new"
   },
   "UKRAINE-11280821-02": {
    "kind": "new"
   },
   "UKRAINE-11280821-03": {
    "kind": "new"
   },
   "UKRAINE-11280821-04": {
    "kind": "new"
   },
   "UKRAINE-11280821-05": {
    "kind": "new"
   },
   "UKRAINE-11280821-06": {
    "kind": "new"
   },
   "UKRAINE-11280821-07": {
    "kind": "new"
   },
   "UKRAINE-11280821-08": {
    "kind": "new"
   },
   "UKRAINE-11280821-09": {
    "kind": "possible",
    "prev": "מתקפה רוסית על פיסוצ'ין במחוז חרקוב",
    "score": 0.467
   },
   "UKRAINE-11280821-10": {
    "kind": "new"
   },
   "UKRAINE-11280821-11": {
    "kind": "new"
   },
   "UKRAINE-11280821-12": {
    "kind": "new"
   },
   "UKRAINE-11280821-13": {
    "kind": "new"
   },
   "UKRAINE-11280821-14": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "תקיפה אוקראינית במתקן דלק ברוסיה",
    "score": 0.65
   },
   "UKRAINE-11280821-15": {
    "kind": "new"
   },
   "UKRAINE-11280821-16": {
    "kind": "new"
   },
   "UKRAINE-11280821-17": {
    "kind": "new"
   },
   "UKRAINE-11280821-18": {
    "kind": "new"
   },
   "UKRAINE-11280821-19": {
    "kind": "new"
   },
   "UKRAINE-11280821-20": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "חילופי אזרחים בין רוסיה לאוקראינה",
    "score": 1.0
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-11-28T1844__north-202611281844.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-11-28T18:44:08+00:00",
   "window": {
    "from": "2026-11-27T18:44:08+00:00",
    "to": "2026-11-28T18:44:08+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202611281844"
   },
   "summary": "בגזרה הצפונית נמשכת פעילות צבאית התקפית של צה\"ל בדרום לבנון ובדרום-מערב סוריה באמצעות תקיפות אוויר, ארטילריה ופיצוצים. בלבנון מתמודד השלטון עם מחלוקת עמוקה סביב עתיד מנדט כוח יוניפי\"ל ופיקוח על נשק חיזבאללה תחת לחץ אמריקני וישראלי, לצד מתח דיפלומטי מול מדינות המפרץ. במקביל, בסוריה מנסה הממשל החדש לבסס שליטה ולשקם את צבאו באמצעות סיוע מסעודיה, על רקע מתקפות מקומיות של חמושים נגד כוחות הביטחון בא-סווידא ובדיר א-זור.",
   "fronts": [
    {
     "name": "חזית דרום לבנון - גבול ישראל",
     "status": "פעילות אש והפגזות ישראליות ממושכות, אחיזה בחמישה מוצבים ומחלוקת על הסדרי הביטחון"
    },
    {
     "name": "חזית דרום-מערב סוריה (דרעא)",
     "status": "ירי ארטילרי ישראלי נקודתי לעבר שטחים חקלאיים"
    },
    {
     "name": "הזירה הפנים-סורית (א-סווידא ודיר א-זור)",
     "status": "אי-יציבות ביטחונית ומתקפות רחפנים ומקלעים של קבוצות חמושות נגד מנגנוני הביטחון"
    },
    {
     "name": "הזירה הדיפלומטית לבנון - ארצות הברית/מפרץ",
     "status": "לחץ בינלאומי לפירוק נשק חיזבאללה ומשבר דיפלומטי מול בחריין"
    }
   ],
   "events": [
    {
     "id": "NORTH-11281844-01",
     "title": "תקיפות והפגזות של צה\"ל במספר מוקדים בדרום לבנון",
     "summary": "כוחות ישראליים ביצעו תקיפות אוויריות, הפגזות ארטילריות ופיצוצים בעיירות וכפרים בדרום לבנון, כולל תקיפות אוויריות באזור כפר תבנית וירי ארטילרי באזורי ברעשית, עינאתא והר עלי א-טאהר.",
     "axis": "חזית ישראל - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T17:46:57+00:00",
     "last_update_at": "2026-11-28T17:46:57+00:00",
     "what_is_not_verified": "היקף הנפגעים והנזקים המדויק מפעולות צה\"ל לא צוין בדיווח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/156547/",
       "published_at": "2026-11-28T17:46:57+00:00"
      }
     ],
     "places": [
      {
       "name": "בינת ג'בייל, לבנון",
       "lat": 33.1195,
       "lon": 35.4328
      },
      {
       "name": "ברעשית, לבנון",
       "lat": 33.1785,
       "lon": 35.4372
      }
     ]
    },
    {
     "id": "NORTH-11281844-02",
     "title": "ירי ארטילרי ישראלי לעבר שטחים חקלאיים בדרום-מערב סוריה",
     "summary": "ארטילריה ישראלית ביצעה ירי לעבר שטחים חקלאיים באזור ואדי א-רקאד ממערב לדרעא בדרום-מערב סוריה.",
     "axis": "חזית ישראל - סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-27T17:32:37+00:00",
     "last_update_at": "2026-11-27T18:44:08+00:00",
     "what_is_not_verified": "קיומם של נפגעים או מטרות ספציפיות שהותקפו מעבר לשטחים חקלאיים",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israel-shells-farmland-in-southwestern-syria-in-new-violation/4140826",
       "published_at": "2026-11-27T17:32:37+00:00"
      }
     ],
     "places": [
      {
       "name": "דרעא, סוריה",
       "lat": 32.6228,
       "lon": 36.1068
      }
     ]
    },
    {
     "id": "NORTH-11281844-03",
     "title": "מתקפות חמושות ופגיעה באנשי כוחות הביטחון של סוריה בא-סווידא ובדיר א-זור",
     "summary": "חמושים ביצעו מתקפות באמצעות רחפנים ומקלעים כבדים באזור רימה חאזם בא-סווידא ופצעו ארבעה אנשי ביטחון סורים, ובמקביל נהרגו שני אנשי ביטחון נוספים במארב ירי על סיור פנימי בדיר א-זור.",
     "axis": "הזירה הפנים-סורית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-27T17:36:45+00:00",
     "last_update_at": "2026-11-27T20:53:30+00:00",
     "what_is_not_verified": "זהות הקבוצות החמושות שביצעו את המתקפות",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/2-syrian-security-personnel-killed-several-injured-in-armed-attack-in-deir-ez-zor/4140980",
       "published_at": "2026-11-27T20:53:30+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/4-syrian-security-personnel-injured-in-drone-attack-in-suwayda-2nd-incident-this-week/4140831",
       "published_at": "2026-11-27T17:36:45+00:00"
      }
     ],
     "places": [
      {
       "name": "א-סווידא, סוריה",
       "lat": 32.7094,
       "lon": 36.5687
      },
      {
       "name": "דיר א-זור, סוריה",
       "lat": 35.3333,
       "lon": 40.15
      }
     ]
    },
    {
     "id": "NORTH-11281844-04",
     "title": "משבר דיפלומטי בין בחריין ללבנון בעקבות כנס אנשי דת בביירות",
     "summary": "בחריין זימנה את שגריר לבנון ומסרה לו איגרת מחאה רשמית על קיום כינוס של אנשי דת שיעים בביירות שגינה גזרי דין של בתי משפט בבחריין; משרד החוץ של לבנון גינה את הדברים והבהיר כי הכנס אינו מייצג את המדינה.",
     "axis": "יחסי חוץ לבנון - מדינות ערב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T13:09:31+00:00",
     "last_update_at": "2026-11-28T17:41:10+00:00",
     "what_is_not_verified": "האם לבנון תנקוט צעדים מעשיים נגד מארגני הכנס כפי שדרשה מנאמה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_bna",
       "url": "https://www.newarab.com/news/bahrain-summons-lebanon-envoy-over-meeting-jailed-scholars",
       "published_at": "2026-11-28T17:41:10+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_bna",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21950726",
       "published_at": "2026-11-28T16:11:45+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_bna",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/970051/lebanese-foreign-ministry-condemns-remarks-targeting-bahrain-at-beirut/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970051",
       "published_at": "2026-11-28T13:09:31+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "מנאמה, בחריין",
       "lat": 26.2235,
       "lon": 50.5822
      }
     ]
    },
    {
     "id": "NORTH-11281844-05",
     "title": "יוזמות דיפלומטיות להארכת משימת יוניפי\"ל בדרום לבנון",
     "summary": "צרפת מקדמת הצעת החלטה במועצת הביטחון שתאפשר לכוח יוניפי\"ל להמשיך בחלק מפעולותיו בדרום לבנון לתקופת מעבר חרף מועד פקיעת המנדט בסוף השנה, נוכח מחלוקות עזות בין לבנון לבין ישראל וארצות הברית לגבי מנגנון הביטחון החלופי.",
     "axis": "הסדרי הביטחון בדרום לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-27T17:48:20+00:00",
     "last_update_at": "2026-11-28T00:02:30+00:00",
     "what_is_not_verified": "האם ארצות הברית וישראל יסכימו לנוסח הצרפתי להמשך פעילות הכוח",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hji0zkpjxe",
       "published_at": "2026-11-28T00:02:30+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/lebanon-says-proposal-underway-have-un-peacekeepers-stay",
       "published_at": "2026-11-27T19:04:06+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/resolution-1701-vs-framework-deal-what-changes-lebanon",
       "published_at": "2026-11-27T17:48:20+00:00"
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
     "id": "NORTH-11281844-06",
     "title": "לחץ אמריקני על ממשלת לבנון לפעול נגד חיזבאללה",
     "summary": "שגריר ארצות הברית בביירות קרא לבכירים לבנונים לנקוט צעדים נגד חיזבאללה, בעוד מקורבים לארגון מסרו כי הוא מעכב צעדים וממתין להתפתחויות במרחב האזורי.",
     "axis": "הזירה הפנים-לבנונית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T13:38:43+00:00",
     "last_update_at": "2026-11-28T13:38:43+00:00",
     "what_is_not_verified": "פרטי הפעולות המדויקות שאותן דורשת ארצות הברית לבצע באופן מיידי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21949552",
       "published_at": "2026-11-28T13:38:43+00:00"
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
     "id": "NORTH-11281844-07",
     "title": "הסכם צבאי בין סוריה לסעודיה ושיקום מנגנוני הביטחון הסוריים",
     "summary": "סוריה חתמה על הסכם צבאי עם סעודיה שנועד לסייע בשיקום צבאה לאחר חילופי השלטון, ובמקביל השלימו מאות אנשי ביטחון קורס נגדים ראשון בפרברי דמשק.",
     "axis": "שיקום המערכת הצבאית בסוריה",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-27T23:08:18+00:00",
     "last_update_at": "2026-11-28T17:42:38+00:00",
     "what_is_not_verified": "פרטי ההסכם הצבאי הסעודי-סורי והאם הוא חורג מייעוץ בלבד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/11/syrias-military-deal-with-saudi-arabia-raises-yemen-questions/",
       "published_at": "2026-11-28T17:42:38+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/732-syrian-security-personnel-graduate-from-1st-post-liberation-noncommissioned-officer-course/4141082",
       "published_at": "2026-11-27T23:08:18+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "פרברי דמשק, סוריה",
       "lat": 33.5593,
       "lon": 36.1618
      }
     ]
    },
    {
     "id": "NORTH-11281844-08",
     "title": "פיצוץ מוקש שהותיר משטר אסד בצפון סוריה",
     "summary": "מוקש שהושאר על ידי המשטר הקודם התפוצץ ליד עיירה במחוז חלב, הביא למותו של ילד ולפציעת אביו.",
     "axis": "הזירה הפנים-סורית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T13:55:47+00:00",
     "last_update_at": "2026-11-28T13:55:47+00:00",
     "what_is_not_verified": "סך נפגעי המוקשים באזור זה בתקופה האחרונה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/child-killed-father-wounded-in-landmine-blast-in-northern-syria/4141446",
       "published_at": "2026-11-28T13:55:47+00:00"
      }
     ],
     "places": [
      {
       "name": "חיאן, סוריה",
       "lat": 34.6019,
       "lon": 37.8995
      },
      {
       "name": "חלב, סוריה",
       "lat": 36.1992,
       "lon": 37.1637
      }
     ]
    },
    {
     "id": "NORTH-11281844-09",
     "title": "סערה בלבנון עקב הימצאות מוצרי שוקולד בעלי כיתוב עברי",
     "summary": "הפצת חפיסות שוקולד קינדר הנושאות כיתוב בעברית ברשת מרכולים בסן אל-פיל עוררה מחאה ציבורית ופתיחת בדיקה ממשלתית עקב חוק החרם על מוצרים מישראל.",
     "axis": "הזירה הפנים-לבנונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T17:30:32+00:00",
     "last_update_at": "2026-11-28T17:30:32+00:00",
     "what_is_not_verified": "נתיב ההברחה המדויק שדרכו נכנסו המוצרים מחוץ לארץ למרכולים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/kinder-bars-hebrew-writing-lebanon-spark-online-stir",
       "published_at": "2026-11-28T17:30:32+00:00"
      }
     ],
     "places": [
      {
       "name": "סן אל-פיל, לבנון",
       "lat": 33.8779,
       "lon": 35.5377
      },
      {
       "name": "טריפולי, לבנון",
       "lat": 34.4374,
       "lon": 35.8349
      }
     ]
    }
   ],
   "not_verified": [
    "טענות על אפשרות לשליחת כוחות סוריים להילחם בתימן במסגרת ההסכם עם סעודיה (הוכחשו רשמית)",
    "מידת ההסכמה הישראלית והאמריקנית ליוזמה הצרפתית להארכת מנדט יוניפי\"ל",
    "זהות המבצעים של תקיפות הרחפנים והמארבים נגד כוחות הביטחון הסוריים בא-סווידא ובדיר א-זור"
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
     "value": 3.3094,
     "unit": "ILS",
     "change_pct": -0.54,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "מניעת התעצמות מחודשת של חיזבאללה בדרום לבנון ושמירה על חופש פעולה ביטחוני",
      "סיום מנדט יוניפי\"ל והחלפתו בתיאום ישיר והסדרים ביטחוניים נוקשים"
     ],
     "inferred": [
      "הפעלת לחץ צבאי רציף באש כדי להרחיק איומים מהגבול ולמנוע חזרת מחבלים",
      "יצירת חיץ ביטחוני בדרום לבנון ובגולן הסורי מול איומים מתפתחים"
     ],
     "forecast": [
      "המשך תקיפות נקודתיות וירי ארטילרי בדרום לבנון ובדרום סוריה לסיכול התבססות חמושים"
     ]
    },
    {
     "actor": "חיזבאללה והפלגים בלבנון",
     "declared": [
      "סירוב למסירת הנשק או לפירוק היכולות הצבאיות של הארגון",
      "תמיכה בהתנגדות ודחיית תכתיבים זרים על ריבונות לבנון"
     ],
     "inferred": [
      "המתנה להתפתחויות אזוריות ודחיית עימותים פנימיים מול ממשלת לבנון",
      "שמירה על השפעה פוליטית וחופש פעולה חרף הלחץ הצבאי והמדיני"
     ],
     "forecast": [
      "המשך מתיחות פנימית בלבנון ועיכוב צעדים מעשיים לפירוק הנשק"
     ]
    },
    {
     "actor": "הממשל החדש בסוריה",
     "declared": [
      "שיקום הצבא והמערך הביטחוני של המדינה לאחר נפילת משטר אסד",
      "בניית קשרים הדוקים ושיתופי פעולה ביטחוניים ומדיניים עם סעודיה ומדינות ערב"
     ],
     "inferred": [
      "השגת לגיטימציה בינלאומית וסיוע כלכלי לשיקום תשתיות המדינה וקליטת פליטים",
      "בלימת ניסיונות של גורמים חמושים מקומיים לערער את המשילות במחוזות הדרום והמזרח"
     ],
     "forecast": [
      "המשך מיקוד בבניית כוחות ביטחון ממוסדים והתמודדות עם מוקדי מרידה מקומיים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/156547/",
     "accessed_at": "2026-11-28T18:44:08+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/child-killed-father-wounded-in-landmine-blast-in-northern-syria/4141446",
     "accessed_at": "2026-11-28T18:44:08+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/11/syrias-military-deal-with-saudi-arabia-raises-yemen-questions/",
     "accessed_at": "2026-11-28T18:44:08+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21949552",
     "accessed_at": "2026-11-28T18:44:08+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/lebanon-news/970051/lebanese-foreign-ministry-condemns-remarks-targeting-bahrain-at-beirut/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970051",
     "accessed_at": "2026-11-28T18:44:08+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/kinder-bars-hebrew-writing-lebanon-spark-online-stir",
     "accessed_at": "2026-11-28T18:44:08+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hji0zkpjxe",
     "accessed_at": "2026-11-28T18:44:08+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-27T09:15:40+00:00",
  "changes": {
   "NORTH-11281844-01": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "תקיפות אוויריות ישראליות ופעילות הריסה בדרום לבנון",
    "score": 0.65
   },
   "NORTH-11281844-02": {
    "kind": "new"
   },
   "NORTH-11281844-03": {
    "kind": "new"
   },
   "NORTH-11281844-04": {
    "kind": "new"
   },
   "NORTH-11281844-05": {
    "kind": "new"
   },
   "NORTH-11281844-06": {
    "kind": "new"
   },
   "NORTH-11281844-07": {
    "kind": "possible",
    "prev": "שיקום ושדרוג מעברי גבול בינלאומיים ברחבי סוריה",
    "score": 0.467
   },
   "NORTH-11281844-08": {
    "kind": "new"
   },
   "NORTH-11281844-09": {
    "kind": "new"
   }
  }
 }
};
