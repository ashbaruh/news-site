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
  "draft": "drafts/ukraine/2026-11-29T0340__ukraine-202611290340.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-11-29T03:40:29+00:00",
   "window": {
    "from": "2026-11-28T03:40:29+00:00",
    "to": "2026-11-29T03:40:29+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202611290340"
   },
   "summary": "הלחימה מתאפיינת בחילופי מהלומות אוויריות נרחבות באמצעות כטב\"מים וטילים לעבר תשתיות אנרגיה, גשרים וריכוזי אוכלוסייה בעומק העורף של שני הצדדים. הצבא האוקראיני מתמקד בפגיעה במוקדי פיקוד, בסיסי כטב\"מים ובצירי לוגיסטיקה מרכזיים בקרים ובשטחים שבשליטת רוסיה, בעוד מוסקבה מעמיקה את הפגיעה במערכות האנרגיה לפני עונת החורף. במקביל, קייב מטילה צנזורה על דיווחי נזקים לתשתיות ומפתחת אמצעי יירוט חדשניים להתמודדות עם האיום האווירי הגובר.",
   "fronts": [
    {
     "name": "חזית זפורוז'יה וברדיאנסק",
     "status": "תקיפות אוקראיניות ממוקדות נגד בסיסי יחידות רחפנים רוסיות, במקביל לירי רוסי לעבר מבני מגורים בעיר המחוז"
    },
    {
     "name": "מרחב קרים ומצר קרץ'",
     "status": "מאמץ אוקראיני מתמשך לשיבוש מערכי הגנה והשבתה מוחלטת של תנועת הרכבות והציוד הצבאי על גשר קרים"
    },
    {
     "name": "עורף אוקראינה (קייב, אודסה ופולטבה)",
     "status": "מתקפות רוסיות אינטנסיביות של כטב\"מים הפוגעות באזורי מגורים, מוסדות אזרחיים ומחסני תבואה"
    },
    {
     "name": "מרחב הגבול ומחוז קורסק",
     "status": "תקיפות כטב\"מים אוקראיניות נגד יעדי תחבורה ומטרות בשטח רוסיה, לצד פעילות הגנה אווירית רוסית"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-11290340-01",
     "title": "תקיפה רוסית על זפורוז'יה",
     "summary": "פגיעה רוסית בבניין מגורים רב-קומות בעיר זפורוז'יה גרמה למותו של אדם אחד ולפציעת שניים נוספים, ביניהם ילד.",
     "axis": "זפורוז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T02:57:29+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T02:57:29+00:00",
     "last_update_at": "2026-11-29T02:57:29+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-attack-on-zaporizhzhia-kills-1-injures-2-including-child/",
       "published_at": "2026-11-29T02:57:29+00:00"
      }
     ],
     "places": [
      {
       "name": "זפורוז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-11290340-02",
     "title": "צו נשיאותי באוקראינה להגבלת פרסומים על פגיעה בתשתיות",
     "summary": "הנשיא זלנסקי חתם על צו האוסר על כלי התקשורת לפרסם מידע על היקף הנזקים לתשתיות קריטיות ועל לוחות הזמנים לתיקונן.",
     "axis": "קייב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T17:26:38+00:00",
     "last_update_at": "2026-11-29T01:57:49+00:00",
     "what_is_not_verified": "אופן אכיפת ההנחיה לא פורט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/nov/29/ukraine-war-briefing-kyiv-restricts-media-reporting-of-damage-to-key-infrastructure-from-russian-strikes",
       "published_at": "2026-11-29T01:57:49+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065147/",
       "published_at": "2026-11-28T17:32:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/zelensky-restricts-media-coverage-of-critical-infrastructure-targeted-by-russian-attacks/",
       "published_at": "2026-11-28T17:26:38+00:00"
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
     "id": "UKRAINE-11290340-03",
     "title": "הריגת תושב באזור חרסון",
     "summary": "שרידי גופתו של התושב האחרון בכפר טיאהינקה אותרו בעת הפסקת אש, לאחר שנהרג בידי כוחות רוסיים.",
     "axis": "חרסון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:28:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T00:28:00+00:00",
     "last_update_at": "2026-11-29T00:28:00+00:00",
     "what_is_not_verified": "נסיבות ההרג המדויקות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_ukrinform",
       "url": "https://www.ukrinform.net/rubric-ato/4189564-russian-forces-kill-last-resident-of-tiahynka-in-kherson-region.html",
       "published_at": "2026-11-29T00:28:00+00:00"
      }
     ],
     "places": [
      {
       "name": "טיאהינקה, מחוז חרסון, אוקראינה",
       "lat": 46.7763,
       "lon": 33.0592
      }
     ]
    },
    {
     "id": "UKRAINE-11290340-04",
     "title": "תקיפות אוקראיניות על גשר קרים באמצעות מערך תקשורת חלופי",
     "summary": "דיווחים מצביעים על כך שמתקפות אוקראינה נגד גשר קרים נעזרו במערכת תקשורת לוויינית של חברה ישראלית, לצד הנחיה נשיאותית להשבית את הגשר באופן מוחלט.",
     "axis": "חצי האי קרים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T10:50:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T10:50:00+00:00",
     "last_update_at": "2026-11-28T22:06:31+00:00",
     "what_is_not_verified": "מידת הפגיעה המדויקת והשימוש הרשמי בטכנולוגיה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h10s5p00yxg",
       "published_at": "2026-11-28T22:06:31+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/49975",
       "published_at": "2026-11-28T10:51:37+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/49974",
       "published_at": "2026-11-28T10:50:00+00:00"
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
     "id": "UKRAINE-11290340-05",
     "title": "פגיעות כטב\"מים רוסיים בעיר קייב ובסביבתה",
     "summary": "מתקפת כלי טיס בלתי מאוישים פגעה במבני משרדים, בגן ילדים ובמבני מגורים בקייב וביישובים סמוכים, וגרמה להרוגה אחת ולמספר פצועים.",
     "axis": "קייב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T19:28:00+00:00",
     "last_update_at": "2026-11-28T20:33:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065135/",
       "published_at": "2026-11-28T20:33:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189650-russian-forces-strike-hatne-in-kyiv-region.html",
       "published_at": "2026-11-28T20:26:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189649-attack-damages-eight-houses-in-bila-tserkva.html",
       "published_at": "2026-11-28T19:59:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189640-death-toll-in-kyiv-attack-rises-to-one-with-five-injured.html",
       "published_at": "2026-11-28T19:28:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      },
      {
       "name": "האטנה, מחוז קייב, אוקראינה",
       "lat": 50.3585,
       "lon": 30.3963
      },
      {
       "name": "בילה צרקווה, מחוז קייב, אוקראינה",
       "lat": 49.797,
       "lon": 30.1158
      }
     ]
    },
    {
     "id": "UKRAINE-11290340-06",
     "title": "פגיעה במחסן תבואה במחוז אודסה",
     "summary": "תקיפה רוסית כוונה לעבר תשתית אחסון תבואה במחוז אודסה וגרמה להרס תבואה אוקראינית ביום ציון ההולודומור.",
     "axis": "אודסה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T20:30:41+00:00",
     "last_update_at": "2026-11-28T20:30:41+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_kyiv_independent",
       "url": "https://kyivindependent.com/russia-attacks-odesa-infrastructure-destroying-ukrainian-grain-on-holodomor-remembrance-day/",
       "published_at": "2026-11-28T20:30:41+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11290340-07",
     "title": "תקיפת כטב\"ם רוסי בקרמנצ'וק",
     "summary": "פגיעת כלי טיס בלתי מאויש בחצר בית דירות בקרמנצ'וק גרמה למותה של אישה ולפציעת שישה בני אדם נוספים.",
     "axis": "פולטבה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T18:35:00+00:00",
     "last_update_at": "2026-11-28T18:35:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065153/",
       "published_at": "2026-11-28T18:35:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קרמנצ'וק, מחוז פולטבה, אוקראינה",
       "lat": 49.0929,
       "lon": 33.4308
      }
     ]
    },
    {
     "id": "UKRAINE-11290340-08",
     "title": "מתקפה אוקראינית על בסיס יחידת הרחפנים רוביקון בברדיאנסק",
     "summary": "כוחות הביטחון של אוקראינה ביצעו תקיפה מתואמת נגד בסיס הדרכה ומחסני רחפנים של יחידת 'רוביקון' הרוסית בברדיאנסק הכבושה.",
     "axis": "זפורוז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T17:23:00+00:00",
     "last_update_at": "2026-11-28T18:29:30+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק מבוסס על הערכות מודיעין בלבד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/over-30-killed-ukraine-hits-russias-elite-rubicon-drone-unit-base-in-occupied-zaporizhzhia-oblast/",
       "published_at": "2026-11-28T18:29:30+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065149/",
       "published_at": "2026-11-28T17:23:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11290340-09",
     "title": "יירוט כטב\"מים אוקראיניים מעל שטח רוסיה",
     "summary": "משרד ההגנה הרוסי טען כי מערכות ההגנה יירטו 83 כלי טיס בלתי מאוישים אוקראיניים מעל שישה מחוזות שונים.",
     "axis": "העורף הרוסי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T17:55:49+00:00",
     "last_update_at": "2026-11-28T17:55:49+00:00",
     "what_is_not_verified": "היקף היירוטים לא אומת על ידי מקורות בלתי תלויים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2226441",
       "published_at": "2026-11-28T17:55:49+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11290340-10",
     "title": "נפגעים בתקיפות אוקראיניות במחוז קורסק ובלוגנסק",
     "summary": "מושלים מטעם רוסיה דיווחו על הרוגים ופצועים כתוצאה מפגיעות כטב\"מים ותקיפות אוקראיניות באזורי קורסק ולוגנסק.",
     "axis": "הגבול והשטחים המוחזקים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T17:41:58+00:00",
     "last_update_at": "2026-11-28T17:50:50+00:00",
     "what_is_not_verified": "אין אימות עצמאי לפרטי האירועים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/emergencies/2226439",
       "published_at": "2026-11-28T17:50:50+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/emergencies/2226437",
       "published_at": "2026-11-28T17:41:58+00:00"
      }
     ],
     "places": [
      {
       "name": "לוגנסק, אוקראינה",
       "lat": 48.5717,
       "lon": 39.2973
      }
     ]
    },
    {
     "id": "UKRAINE-11290340-11",
     "title": "הפלת כטב\"ם סילוני באמצעות מערכת לייזר אוקראינית",
     "summary": "גורמים רשמיים באוקראינה הודיעו על יירוט ראשון של כטב\"ם רוסי סילוני באמצעות נשק לייזר נסיוני בשם בליסק.",
     "axis": "הגנה אווירית אוקראינית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T03:19:04+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T03:19:04+00:00",
     "last_update_at": "2026-11-28T03:40:29+00:00",
     "what_is_not_verified": "מיקום היירוט ויכולת הפריסה המבצעית הרחבה של המערכת",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_brave1",
       "url": "https://www.theguardian.com/world/2026/nov/28/ukraine-war-briefing-zelenskyy-criticises-trump-for-calling-putin-his-friend-kyiv-deploys-new-laser-weapon",
       "published_at": "2026-11-28T03:19:04+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות על היקף הנפגעים המדויק בתקיפה על בסיס יחידת רוביקון בברדיאנסק",
    "מספר כלי הטיס הבלתי מאוישים שיירט צבא רוסיה מעל שטח המדינה",
    "הדיווחים לגבי זהות הגורמים הטכנולוגיים ששימשו לתקיפת גשר קרים",
    "ההצעה לשימוש בפסולת רדיואקטיבית מצ'רנוביל לתקיפת ערים ברוסיה"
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
      "השמדה מוחלטת והוצאה לצמיתות מכלל שימוש של גשר קרים כדי לקטוע את האספקה הצבאית הרוסית",
      "איסור פרסום מידע על נזקי תקיפות לתשתיות ואבטחת מתקני האנרגיה לקראת עונת החורף"
     ],
     "inferred": [
      "שיבוש מערכי הכטב\"מים של הצבא הרוסי באמצעות פגיעה במרכזי ההדרכה והפיקוד שלהם",
      "הפחתת היתרון האווירי של רוסיה על ידי פיתוח טכנולוגיות יירוט חדשות מבוססות לייזר"
     ],
     "forecast": [
      "המשך ניסיונות התקיפה הממוקדים נגד נתיבי תחבורה אסטרטגיים ובסיסי שיגור בשטחים המוחזקים",
      "החמרת האכיפה והפיקוח על המידע המופץ בתקשורת וברשתות החברתיות המקומיות"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "המשך הפעילות לסיכול מערכי הכטב\"מים האוקראיניים והגנה על שטח הפדרציה הרוסית",
      "דחיית הניסיונות לקשור בין אירועים היסטוריים להקשרים פוליטיים וצבאיים עכשוויים"
     ],
     "inferred": [
      "הפעלת לחץ מוגבר על התשתיות האזרחיות והאנרגטיות של אוקראינה עם התקרבות החורף",
      "שימור צירי התנועה והאספקה הלוגיסטית לחצי האי קרים למרות הפגיעות החוזרות"
     ],
     "forecast": [
      "הסלמה נוספת בתקיפות כטב\"מים וטילים לעבר תשתיות דלק, אנרגיה ותחבורה ברחבי אוקראינה",
      "תגבור מערכי ההגנה האווירית באזורי הגבול וסביב מתקנים אסטרטגיים בעומק רוסיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/nov/28/ukraine-war-briefing-zelenskyy-criticises-trump-for-calling-putin-his-friend-kyiv-deploys-new-laser-weapon",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/over-30-killed-ukraine-hits-russias-elite-rubicon-drone-unit-base-in-occupied-zaporizhzhia-oblast/",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/11/28/8065149/",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/emergencies/2226437",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/49974",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4189640-death-toll-in-kyiv-attack-rises-to-one-with-five-injured.html",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/h10s5p00yxg",
     "accessed_at": "2026-11-29T03:40:29+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-28T08:21:21+00:00",
  "changes": {
   "UKRAINE-11290340-01": {
    "kind": "new"
   },
   "UKRAINE-11290340-02": {
    "kind": "new"
   },
   "UKRAINE-11290340-03": {
    "kind": "new"
   },
   "UKRAINE-11290340-04": {
    "kind": "new"
   },
   "UKRAINE-11290340-05": {
    "kind": "possible",
    "prev": "תקיפה רוסית על תחנת כוח במחוז קייב",
    "score": 0.633
   },
   "UKRAINE-11290340-06": {
    "kind": "new"
   },
   "UKRAINE-11290340-07": {
    "kind": "possible",
    "prev": "פגיעה במוסדות חינוך בקרמנצ'וק",
    "score": 0.633
   },
   "UKRAINE-11290340-08": {
    "kind": "new"
   },
   "UKRAINE-11290340-09": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "טענה רוסית ליירוט מאסיבי של כטב\"מים אוקראיניים",
    "score": 0.65
   },
   "UKRAINE-11290340-10": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "נפגעים בתקיפות רוסיות במחוז דונצק",
    "score": 0.65
   },
   "UKRAINE-11290340-11": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "יירוט מבצעי ראשון באמצעות נשק לייזר אוקראיני",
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
