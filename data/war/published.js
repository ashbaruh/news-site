/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-13T0342__yemen-202612130342.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-13T03:42:04+00:00",
   "window": {
    "from": "2026-12-12T03:42:04+00:00",
    "to": "2026-12-13T03:42:04+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612130342"
   },
   "summary": "הלחימה בין החותים לכוחות ממשלת תימן והקואליציה בהובלת סעודיה רושמת הסלמה חריפה וחילופי מהלומות במספר מוקדים. הזירה מתאפיינת בפעולות ימיות וסיכול הברחות נשק שהובילו לתקיפות כטבמים על מפקדת משמר החופים בעדן, לצד הפגזות הדדיות ומצור בתעז. במקביל נרשמה הסלמה ישירה בין החותים לסעודיה באמצעות תקיפות אוויריות קטלניות בצפון תימן מול שיגורי טילים וכטבמים לעבר מתקני אנרגיה ויעדים מרכזיים בממלכה.",
   "fronts": [
    {
     "name": "חזית עדן והחוף הדרומי",
     "status": "מתיחות והסלמה בעקבות תפיסת ספינות הברחה ותקיפת מפקדת משמר החופים בכטבמים מתאבדים"
    },
    {
     "name": "חזית תעז",
     "status": "קרבות עזים, ניסיונות הסתערות של החותים, הפגזות על אזרחים והידוק המצור על העיר"
    },
    {
     "name": "חזית צפון תימן וסעודיה",
     "status": "תקיפות אוויריות נרחבות של הקואליציה בצעדה ובצנעא לצד שיגורי טילים וכטבמים חותיים לעבר ערי סעודיה"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12130342-01",
     "title": "מתקפת כטבמים חותית על מפקדת משמר החופים בעדן",
     "summary": "החותים שיגרו שלושה כטבמים לעבר מטה משמר החופים במחוז א-תוואהי בעדן, בתגובה לתפיסת כלי שיט שהבריח אמצעי לחימה. במתקפה נהרגו ארבעה בני אדם, שלושה נפצעו ושניים הוגדרו נעדרים.",
     "axis": "תימן פנימי - דרום תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T13:55:28+00:00",
     "last_update_at": "2026-12-12T23:19:00+00:00",
     "what_is_not_verified": "החותים לא אישרו רשמית את ביצוע התקיפה באופן פומבי בדיווחים אלה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_ea1f9cdcb4e97578",
       "url": "https://www.newarab.com/news/yemen-gov-says-four-killed-houthi-strike-aden-coastguards",
       "published_at": "2026-12-12T23:19:00+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_ea1f9cdcb4e97578",
       "url": "https://www.al-monitor.com/originals/2026/12/yemeni-authorities-say-four-killed-houthi-strike-aden-coastguards-after-arms",
       "published_at": "2026-12-12T22:30:24+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "fh_ea1f9cdcb4e97578",
       "url": "https://www.france24.com/en/middle-east/20261212-new-houthi-strikes-in-saudi-arabia-following-attack-in-yemen",
       "published_at": "2026-12-12T21:59:37+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_ea1f9cdcb4e97578",
       "url": "https://www.newarab.com/news/four-killed-drone-attack-aden-protests-tel-aviv",
       "published_at": "2026-12-12T21:15:05+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_ea1f9cdcb4e97578",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-strikes-kill-55-yemen-houthi-media-says",
       "published_at": "2026-12-12T17:30:26+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_ea1f9cdcb4e97578",
       "url": "https://www.sabanew.net/viewstory/157589",
       "published_at": "2026-12-12T14:24:27+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_009935f3955b4a45",
       "url": "https://www.sabanew.net/viewstory/157587",
       "published_at": "2026-12-12T13:55:28+00:00"
      }
     ],
     "places": [
      {
       "name": "עדן, תימן",
       "lat": 12.7896,
       "lon": 45.0285
      }
     ]
    },
    {
     "id": "YEMEN-12130342-02",
     "title": "תקיפות אוויריות של הקואליציה על מתקן כליאה בצעדה ומוקדים נוספים",
     "summary": "מטוסי הקואליציה בהובלת סעודיה תקפו מתקן כליאה של שירותי הביטחון והמודיעין החותיים בצעדה. החותים דיווחו על עשרות הרוגים ועשרות פצועים במתקן, וכן על עשרות נפגעים נוספים בתקיפות במחוזות צנעא, דמאר ותעז.",
     "axis": "סעודיה - צפון תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T14:35:41+00:00",
     "last_update_at": "2026-12-12T23:19:00+00:00",
     "what_is_not_verified": "מספר ההרוגים המדויק נע בין 55 ל-57 בצעדה, וסעודיה טרם אישרה רשמית את הפגיעה במתקן הכליאה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemen-gov-says-four-killed-houthi-strike-aden-coastguards",
       "published_at": "2026-12-12T23:19:00+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/dozens-killed-saudi-strike-detention-facility-yemen-houthi-run-agency-says",
       "published_at": "2026-12-12T17:46:30+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-strikes-kill-55-yemen-houthi-media-says",
       "published_at": "2026-12-12T17:30:26+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/houthis-say-55-killed-in-prison-strike",
       "published_at": "2026-12-12T15:01:57+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-55-killed-prison-strike-yemen",
       "published_at": "2026-12-12T14:35:41+00:00"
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
     "id": "YEMEN-12130342-03",
     "title": "תקיפות חותיות על יעדי תשתית ואנרגיה ברחבי סעודיה",
     "summary": "החותים טענו כי ביצעו חמישה מבצעי תקיפה בסעודיה, בהם פגיעה במתקן גז המספק את ריאד, הרובע הפיננסי בבירה, נמל גדה ותחנת שאיבה בצינור הנפט מזרח-מערב. מנגד דיווחה הקואליציה על יירוט טילים בליסטיים וכטבמים.",
     "axis": "החותים - סעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T14:35:41+00:00",
     "last_update_at": "2026-12-12T23:19:00+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת וטענת החותים לפגיעות ישירות ושרפה במתקן הגז לא אומתו על ידי מקור עצמאי או סעודי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemen-gov-says-four-killed-houthi-strike-aden-coastguards",
       "published_at": "2026-12-12T23:19:00+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261212-new-houthi-strikes-in-saudi-arabia-following-attack-in-yemen",
       "published_at": "2026-12-12T21:59:37+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-claim-attacks-jeddah-port-and-saudi-oil-pipeline",
       "published_at": "2026-12-12T21:02:13+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-55-killed-prison-strike-yemen",
       "published_at": "2026-12-12T14:35:41+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "גדה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      }
     ]
    },
    {
     "id": "YEMEN-12130342-04",
     "title": "תקיפה אווירית סעודית על מתקן בצנעא",
     "summary": "פיצוץ עז נשמע והיתמר עשן בבירה צנעא בעקבות תקיפה שיוחסה לקואליציה הסעודית. כלי תקשורת חותיים טענו כי הותקף בית מטבחיים לעופות ואדם אחד נהרג.",
     "axis": "סעודיה - צנעא",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T08:31:56+00:00",
     "last_update_at": "2026-12-12T14:35:41+00:00",
     "what_is_not_verified": "סעודיה לא אישרה רשמית את היעד המותקף",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_38eb438d76adced2",
       "url": "https://www.newarab.com/news/houthis-say-55-killed-prison-strike-yemen",
       "published_at": "2026-12-12T14:35:41+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_c131e83247e0917b",
       "url": "https://www.newarab.com/news/explosion-heard-sanaa-houthis-report-saudi-strike",
       "published_at": "2026-12-12T08:31:56+00:00"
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
     "id": "YEMEN-12130342-05",
     "title": "הסלמת הלחימה והמצור במחוז תעז",
     "summary": "קרבות והפגזות נרשמו במחוז תעז. ממשלת תימן דיווחה על פגיעות באזרחים מהפגזות חותיות, סגירת מעבר אל-הנגר והידוק המצור, בעוד כוחות הממשלה טענו למאות תקיפות נגד מטרות החותים.",
     "axis": "תימן פנימי - חזית תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T16:11:50+00:00",
     "last_update_at": "2026-12-12T21:15:05+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק בתעז אינו תואם בין המקורות השונים (ילדה הרוגה ו-21 פצועים לעומת שישה הרוגים)",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_aabf00a24081e6ac",
       "url": "https://www.newarab.com/news/four-killed-drone-attack-aden-protests-tel-aviv",
       "published_at": "2026-12-12T21:15:05+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_aabf00a24081e6ac",
       "url": "https://www.sabanew.net/viewstory/157612",
       "published_at": "2026-12-12T18:47:53+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_aabf00a24081e6ac",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-strikes-kill-55-yemen-houthi-media-says",
       "published_at": "2026-12-12T17:30:26+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_b4645c708c204725",
       "url": "https://www.sabanew.net/viewstory/157596",
       "published_at": "2026-12-12T16:16:43+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_fd5464df28f75b78",
       "url": "https://www.sabanew.net/viewstory/157595",
       "published_at": "2026-12-12T16:11:50+00:00"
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
     "id": "YEMEN-12130342-06",
     "title": "תפיסת כלי שיט להברחת אמצעי לחימה על ידי משמר החופים של תימן",
     "summary": "כוחות ממשלת תימן יירטו ותפסו בימים האחרונים שני כלי שיט החשודים בהברחת אמצעי לחימה מאיראן עבור החותים.",
     "axis": "הזירה הימית - מפרץ עדן וסביבתו",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T17:21:59+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T17:21:59+00:00",
     "last_update_at": "2026-12-12T23:19:00+00:00",
     "what_is_not_verified": "זהות הספינות ומקור אמצעי הלחימה המדויק לא אומתו באופן בלתי תלוי מעבר להודעת הרשויות התימניות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_6ffcd65f81239c6a",
       "url": "https://www.newarab.com/news/yemen-gov-says-four-killed-houthi-strike-aden-coastguards",
       "published_at": "2026-12-12T23:19:00+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_6ffcd65f81239c6a",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-strikes-kill-55-yemen-houthi-media-says",
       "published_at": "2026-12-12T17:30:26+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_6ffcd65f81239c6a",
       "url": "https://www.sabanew.net/viewstory/157605",
       "published_at": "2026-12-12T17:21:59+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת החותים על גרימת נזק ושרפה במתקן הגז המספק את ריאד ובצינור הנפט הסעודי",
    "מספר ההרוגים המדויק בתקיפת הכלא בצעדה (מדווח בין 55 ל-57 הרוגים)",
    "מספר הנפגעים המדויק בהפגזות על העיר תעז",
    "טענת כוחות צבא תימן על פגיעה במאות מפקדים ולוחמים חותיים במסגרת מאות תקיפות"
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
     "value": 3.3212,
     "unit": "ILS",
     "change_pct": 1.17,
     "source_id": "src_ecb",
     "as_of": "2026-12-11T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "התנועה החותית",
     "declared": [
      "תקיפת תשתיות אנרגיה ומרכזים פיננסיים בסעודיה כגמול על תקיפות הקואליציה",
      "פגיעה במשמר החופים בעדן בתגובה לניתוק נתיבי אספקת הנשק"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי וצבאי על סעודיה כדי לבלום את הפצצותיה",
      "שמירה על נתיבי הברחת האמל״ח הימיים וביסוס שליטה במרחב תעז"
     ],
     "forecast": [
      "המשך ניסיונות פגיעה במטרות איכות בסעודיה באמצעות כטבמים וטילים",
      "החרפת פעולות התגמול נגד כוחות הביטחון של ממשלת תימן במרחב הימי והיבשתי"
     ]
    },
    {
     "actor": "ממשלת תימן המוכרת בינלאומית והקואליציה",
     "declared": [
      "המשך סיכול הברחות נשק מאיראן והגנה על המים הטריטוריאליים",
      "דרישה מהקהילה הבינלאומית להביא להסרת המצור החותי מעל תעז"
     ],
     "inferred": [
      "החלשת היכולות הצבאיות והלוגיסטיות של החותים בצפון ובחופים",
      "פגיעה במערכי הפיקוד והמודיעין החותיים באמצעות תקיפות אוויריות ממוקדות"
     ],
     "forecast": [
      "הגברת האבטחה והפיקוח על כלי שיט בים סוף ובמפרץ עדן",
      "המשך פעילות סיכול והגנה אווירית מפני שיגורים לעבר ריאד ומתקני הנפט"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/dozens-killed-saudi-strike-detention-facility-yemen-houthi-run-agency-says",
     "accessed_at": "2026-12-13T03:42:04+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261212-new-houthi-strikes-in-saudi-arabia-following-attack-in-yemen",
     "accessed_at": "2026-12-13T03:42:04+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-strikes-kill-55-yemen-houthi-media-says",
     "accessed_at": "2026-12-13T03:42:04+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/yemen-gov-says-four-killed-houthi-strike-aden-coastguards",
     "accessed_at": "2026-12-13T03:42:04+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157605",
     "accessed_at": "2026-12-13T03:42:04+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-12T15:09:21+00:00",
  "changes": {
   "YEMEN-12130342-01": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "מתקפת כטב\"מים על מפקדת משמר החופים בעדן",
    "score": 1.0
   },
   "YEMEN-12130342-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפה אווירית של הקואליציה על מתקן כליאה בסעדה",
    "score": 1.0
   },
   "YEMEN-12130342-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "אזהרות פינוי חות'יות ליעדים בסעודיה",
    "score": 1.0
   },
   "YEMEN-12130342-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות אוויריות בצנעא ובמחוזות נוספים",
    "score": 1.0
   },
   "YEMEN-12130342-05": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "הסלמה צבאית וקרבות במחוז תעז",
    "score": 0.817
   },
   "YEMEN-12130342-06": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-12T1717__iran-202612121717.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-12T17:17:24+00:00",
   "window": {
    "from": "2026-12-11T17:17:24+00:00",
    "to": "2026-12-12T17:17:24+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612121717"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל מתמקד בלחץ כלכלי ומצור ימי אמריקני שפגעו ביצוא הנפט, לצד משבר אנרגיה פנימי חמור ברפובליקה האסלאמית. בישראל נכנסה הנהגה חדשה שמגדירה את הפלת המשטר כיעד מרכזי אך שוקלת את עיתוי הפעולות הצבאיות והאפשרות להסדר הוצאת האורניום. במקביל, שלוחותיה של איראן באזור ממשיכות בשיגורים ופעולות תקיפה בים האדום ובחצי האי ערב.",
   "fronts": [
    {
     "name": "המצור הימי והסנקציות הכלכליות נגד איראן",
     "status": "ארה\"ב מפעילה מצור ימי שעצר את ייצוא הנפט לסין, והקונגרס השאיר חופש פעולה התקפי לממשל"
    },
    {
     "name": "הזירה הפנימית והאנרגטית באיראן",
     "status": "משבר אנרגיה חמור הוביל להשבתת מוסדות חינוך וממשל, במקביל למאמצי שיקום חלקיים של מתקני גז שנפגעו במלחמה"
    },
    {
     "name": "החזית הישראלית מול איראן",
     "status": "הצהרות בירושלים על חתירה לסיום שלטון המשטר בטהראן מול הימנעות מהחלטה על תקיפה מיידית"
    },
    {
     "name": "שלוחות איראן בתימן והמפרץ",
     "status": "החות'ים תוקפים יעדים של משמר החופים בתימן ומשגרים טילים וכטב\"מים לעבר ערב הסעודית"
    },
    {
     "name": "ציר עיראק-איראן",
     "status": "עיראק סוגרת מעברי גבול באזור כורדיסטן תחת לחץ אמריקני להגבלת מיליציות פרו-איראניות"
    }
   ],
   "events": [
    {
     "id": "IRAN-12121717-01",
     "title": "השבתת מוסדות באיראן בעקבות משבר אנרגיה ונזקי מלחמה",
     "summary": "רשויות השלטון באיראן השביתו בתי ספר, אוניברסיטאות ומשרדי ממשלה עקב מחסור חריף בגז וחשמל, הנובע מפגיעות מלחמה בסנקציות.",
     "axis": "איראן - פנים ומערב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T20:46:33+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T20:46:33+00:00",
     "last_update_at": "2026-12-12T17:02:40+00:00",
     "what_is_not_verified": "היקף ההשפעה המדויק על משק האנרגיה ומשך ההשבתות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/12/iran-shuts-down-schools-offices-as-energy-shortage-bites?traffic_source=rss",
       "published_at": "2026-12-12T17:02:40+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hjallcql7l",
       "published_at": "2026-12-12T16:20:15+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612121794",
       "published_at": "2026-12-12T09:22:45+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-announces-second-shutdown-saturday-face-gas-shortages-flu-spread",
       "published_at": "2026-12-11T20:46:33+00:00"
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
     "id": "IRAN-12121717-02",
     "title": "מנהיג איראן מוג'תבא ח'אמנאי דחה פניות לקבלת תואר סמכות הלכתית עליונה",
     "summary": "המנהיג העליון של איראן פרסם הודעה לפיה הוא מסרב לקבל על עצמו את מעמד המראג' א-תקליד, בציינו כי ישנם חכמי דת בכירים וראויים אחרים.",
     "axis": "איראן - פנים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T15:46:31+00:00",
     "last_update_at": "2026-12-12T16:57:05+00:00",
     "what_is_not_verified": "המניעים הפוליטיים המלאים מאחורי ההחלטה והשפעתה על יציבות שלטונו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_ffc5d1681fc10377",
       "url": "https://t.me/alexmehacarmel/50419",
       "published_at": "2026-12-12T16:57:05+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_ffc5d1681fc10377",
       "url": "https://en.irna.ir/news/86347961/Leader-says-would-not-accept-Marja-iyyah-responsibility",
       "published_at": "2026-12-12T16:10:44+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_ffc5d1681fc10377",
       "url": "https://www.al-monitor.com/originals/2026/12/irans-khamenei-rejects-calls-act-top-shiite-muslim-authority-state-media-reports",
       "published_at": "2026-12-12T15:46:31+00:00"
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
     "id": "IRAN-12121717-03",
     "title": "הצהרות בישראל על הגדרת הפלת המשטר האיראני כיעד מרכזי",
     "summary": "סגנית שר החוץ של ישראל ציינה בראיון כי ראש הממשלה הנכנס איזנקוט קבע שקץ המשטר בטהראן הוא המטרה החשובה ביותר, בעוד הערכות אחרות מצביעות על ריסון בנוגע לתקיפה מיידית.",
     "axis": "ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T00:55:00+00:00",
     "last_update_at": "2026-12-12T16:34:01+00:00",
     "what_is_not_verified": "המדיניות המבצעית והצבאית המעשית שתינקט בפועל להשגת יעד זה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135175",
       "published_at": "2026-12-12T16:34:01+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22049099",
       "published_at": "2026-12-12T16:30:13+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612112068",
       "published_at": "2026-12-12T00:55:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12121717-04",
     "title": "הסגר הימי האמריקני חסם את יצוא הנפט של איראן לסין",
     "summary": "שר האוצר של ארצות הברית הודיע כי המצור הימי האמריקני הביא לקטיעה מוחלטת של משלוחי הנפט מאיראן לסין.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T15:17:13+00:00",
     "last_update_at": "2026-12-12T15:17:13+00:00",
     "what_is_not_verified": "האם היקף היצוא האיראני לסין אכן ירד לאפס באופן מלא",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_9567097735dfd65e",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-no-longer-exporting-oil-china-says-us-treasury-secretary",
       "published_at": "2026-12-12T15:17:13+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12121717-05",
     "title": "שיקום מחצית מיכולת ייצור הגז באיראן שניזוקה במלחמה",
     "summary": "בכיר בחברת הגז הלאומית של איראן דיווח כי כ-50 אחוזים מכושר ייצור הגז שנפגע מאז תחילת הלחימה בפברואר הוחזרו לפעילות.",
     "axis": "איראן - מערב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T13:50:43+00:00",
     "last_update_at": "2026-12-12T13:50:43+00:00",
     "what_is_not_verified": "נתוני השיקום המדויקים בשטח שלא אומתו באופן בלתי תלוי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/50-percent-irans-gas-production-capacity-restored-after-damage-during",
       "published_at": "2026-12-12T13:50:43+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12121717-06",
     "title": "תקיפת כטב\"מים חות'ית נגד מפקדת משמר החופים בתימן עקב סיכול הברחות נשק איראני",
     "summary": "כוחות החות'ים שיגרו כטב\"מים מתאבדים לעבר מפקדת משמר החופים בעדן וגרמו לנפגעים, יומיים לאחר שנתפסה ספינה שנחשדה בהברחת אמצעי לחימה מאיראן.",
     "axis": "תימן - שלוחות איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T13:04:13+00:00",
     "last_update_at": "2026-12-12T15:24:14+00:00",
     "what_is_not_verified": "מספר הנפגעים והנעדרים הסופי בתקיפה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-coastguard-seizes-another-another-tanker-gulf-aden-after-four",
       "published_at": "2026-12-12T15:24:14+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/three-explosions-reported-yemens-aden-fighting-houthis-escalates",
       "published_at": "2026-12-12T13:04:13+00:00"
      }
     ],
     "places": [
      {
       "name": "עדן, תימן",
       "lat": 12.7896,
       "lon": 45.0285
      }
     ]
    },
    {
     "id": "IRAN-12121717-07",
     "title": "יירוט טילים וכטב\"מים של החות'ים שכוונו לריאד",
     "summary": "הקואליציה בראשות סעודיה הודיעה כי יירטה טילים בליסטיים וכטב\"מים ששוגרו על ידי החות'ים לעבר בירת הממלכה.",
     "axis": "שלוחות איראן - המפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T21:46:31+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T21:46:31+00:00",
     "last_update_at": "2026-12-12T00:30:24+00:00",
     "what_is_not_verified": "מספר הטילים והכטב\"מים המדויק ששוגרו ויורטו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/saudi-led-coalition-intercepts-two-houthi-missiles-drones-fired-riyadh",
       "published_at": "2026-12-12T00:30:24+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-attacks-riyadh-financial-district-jeddah-port",
       "published_at": "2026-12-11T21:46:31+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, ערב הסעודית",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "IRAN-12121717-08",
     "title": "סגירת מעברי הגבול בין עיראק לאיראן באזור כורדיסטן",
     "summary": "ממשלת עיראק הודיעה על סגירת מעברי גבול עם איראן ואיטום קטעי גבול בטענה של מאבק בהברחות, מהלך שנתפס בטהראן כלחץ אמריקני.",
     "axis": "עיראק - איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T17:25:59+00:00",
     "last_update_at": "2026-12-11T17:25:59+00:00",
     "what_is_not_verified": "מידת התיאום הישיר בין הממשל האמריקני לממשלת בגדאד בנוגע לסגירה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261211-iraq-closes-kurdistan-border-crossings-iran",
       "published_at": "2026-12-11T17:25:59+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת שר האוצר האמריקני על קטיעה מוחלטת של כלל יצוא הנפט האיראני לסין",
    "מידת ההתקדמות בשיקום 50 אחוזים מכושר ייצור הגז באיראן",
    "מספר הנפגעים וההרוגים המדויק בתקיפת החות'ים על מפקדת משמר החופים בעדן",
    "ההערכות וההדלפות לגבי עמדותיו של איזנקוט בנוגע להסדר פינוי האורניום המועשר או תקיפה באיראן"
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
      "המשך שמירה על הנהגת המהפכה תוך הפרדת הסמכות ההלכתית העליונה",
      "שיקום תשתיות האנרגיה ומתקני הגז שנפגעו בלחימה"
     ],
     "inferred": [
      "שימור הכלכלה והיציבות הפנימית מול לחץ סנקציות ומצור ימי",
      "שמירה על נתיבי הברחה והשפעה אזורית דרך עיראק ותימן"
     ],
     "forecast": [
      "המשך התמודדות עם תסיסה חברתית בשל קריסת תשתיות החשמל והחימום",
      "ניסיונות לעקוף את המצור הימי באמצעות נתיבים חלופיים"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "חסימת הכנסות הנפט של איראן וניתוק קשרי הסחר שלה עם סין",
      "דרישה מעיראק לפרק מנשקן מיליציות הנתמכות בידי טהראן"
     ],
     "inferred": [
      "הפעלת מקסימום לחץ כלכלי ותשתיותי כדי לערער את יציבות המשטר האיראני",
      "הימנעות זמנית מהסלמה צבאית רחבה תוך השארת אופציות התקפיות פתוחות"
     ],
     "forecast": [
      "החרפת הסנקציות על נתיבי סחר ורשתות פיננסיות המסייעות לטהראן",
      "הגברת הלחץ הדיפלומטי על מדינות האזור לחסום הברחות איראניות"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הגדרת הפלת המשטר האיראני כמטרה עליונה",
      "הרתעת גורמים עוינים תוך הדגשת נכונות הממשלה החדשה להגן על המדינה"
     ],
     "inferred": [
      "בחינת חלופות מדיניות לצמצום איום הגרעין, לרבות הוצאת האורניום המועשר, לפני פנייה לאופציה צבאית",
      "חתירה לבידוד אזורי של איראן תוך קידום הסכמים עם סעודיה"
     ],
     "forecast": [
      "תיאום הדוק עם הממשל האמריקני לגבי מנופי הלחץ על טהראן",
      "שמירה על כוננות לפעולה צבאית באם ייכשלו מנגנוני הלחץ האחרים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/12/iran-shuts-down-schools-offices-as-energy-shortage-bites?traffic_source=rss",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-attacks-riyadh-financial-district-jeddah-port",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261211-iraq-closes-kurdistan-border-crossings-iran",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612112068",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86347961/Leader-says-would-not-accept-Marja-iyyah-responsibility",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22049099",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/three-explosions-reported-yemens-aden-fighting-houthis-escalates",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135175",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50419",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hjallcql7l",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-12T03:40:27+00:00",
  "changes": {
   "IRAN-12121717-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "השבתת מוסדות באיראן בעקבות משבר אנרגיה ונזקי מלחמה",
    "score": 1.0
   },
   "IRAN-12121717-02": {
    "kind": "new"
   },
   "IRAN-12121717-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "דיוני חפיפה בישראל בנושא תקיפה באיראן",
    "score": 1.0
   },
   "IRAN-12121717-04": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "אכיפת סגר ימי אמריקני על איראן",
    "score": 0.65
   },
   "IRAN-12121717-05": {
    "kind": "new"
   },
   "IRAN-12121717-06": {
    "kind": "new"
   },
   "IRAN-12121717-07": {
    "kind": "new"
   },
   "IRAN-12121717-08": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "סגירת מעברי גבול בין עיראק לאיראן",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-13T0340__ukraine-202612130340.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-13T03:40:39+00:00",
   "window": {
    "from": "2026-12-12T03:40:39+00:00",
    "to": "2026-12-13T03:40:39+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612130340"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה נמשכת בעצימות גבוהה במקביל למגעים מדיניים וללחץ דיפלומטי גובר מצד הממשל האמריקני החדש להגעה להפסקת אש. כוחות רוסיה מגבירים את התקיפות על תשתיות אנרגיה וריכוזי אוכלוסייה בדרום ובמזרח, בעוד קייב מתמודדת עם קשיים בהשגת חימוש מתקדם לצד עיכובים פוליטיים בהליכי הצטרפותה לאיחוד האירופי.",
   "fronts": [
    {
     "name": "חזית חרסון והדרום",
     "status": "החרפת תקיפות ארטילריה וכטב\"מים על רקע הפוגות הומניטריות ופגיעה בתשתיות חשמל וחימום"
    },
    {
     "name": "חזית חרקוב",
     "status": "פגיעות של כלי טיס בלתי מאוישים בכלי רכב ותשתיות אזרחיות"
    },
    {
     "name": "גבול מחוז בלגורוד ועורף רוסיה",
     "status": "תקיפות כטב\"מים אוקראיניות נגד מטרות מעבר לגבול ושיבוש תנועת משאיות"
    },
    {
     "name": "הזירה המדינית והבין-לאומית",
     "status": "הפעלת לחץ אמריקני כבד להסדר, ויכוחים על אספקת מערכות הגנה וחסימות סביב שילוב אוקראינה באיחוד האירופי"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12130340-01",
     "title": "הסכם על הפסקת אש לחגים ועסקת חילופי שבויים",
     "summary": "נשיא ארצות הברית דונלד טראמפ הודיע כי נשיא רוסיה ולדימיר פוטין הסכים להפוגת אש בימי השנה האזרחית החדשה וחג המולד האורתודוקסי, לצד חילופי 3,404 שבויים בין הצדדים, מהלך שזכה לגיבוי מצידו של נשיא אוקראינה וולודימיר זלנסקי.",
     "axis": "משא ומתן ומגעים דיפלומטיים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T02:56:14+00:00",
     "last_update_at": "2026-12-12T17:40:00+00:00",
     "what_is_not_verified": "פרטי יישום הפסקת האש ומועדי הביצוע המדויקים של שחרור השבויים טרם פורסמו במלואם.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067477/",
       "published_at": "2026-12-12T17:40:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/12/ukraine-war-briefing-putin-agrees-to-holiday-ceasefire-and-prisoner-swap-in-constructive-trump-call",
       "published_at": "2026-12-12T02:56:14+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12130340-02",
     "title": "שיחת טלפון מתוחה בין טראמפ לזלנסקי ודרישה למשא ומתן במוסקבה",
     "summary": "נשיא ארצות הברית קיים שיחה בת כחמישים דקות עם נשיא אוקראינה, שבה הפעיל עליו לחץ לנסוע למוסקבה כדי לנהל מגעים ישירים עם ולדימיר פוטין, מתח ביקורת על נכונות קייב להגיע להסדר, והבהיר כי אין לצפות לאספקת מיירטי פטריוט נוספים.",
     "axis": "משא ומתן ומדיניות בינלאומית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T17:35:20+00:00",
     "last_update_at": "2026-12-13T03:20:49+00:00",
     "what_is_not_verified": "הציטוטים המדויקים מתוך השיחה נשענים על הדלפות של פקידים אוקראינים ואירופים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/13/ukraine-war-briefing-putin-to-join-g20-via-video-call-trump-says-as-zelenskyy-slams-kyivs-absence",
       "published_at": "2026-12-13T03:20:49+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4194646-trump-demanded-zelensky-travel-to-moscow-for-talks-with-putin-reuters-reports.html",
       "published_at": "2026-12-12T20:21:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/us-news/2026/dec/12/trump-zelenskyy-phone-call-ukraine-russia",
       "published_at": "2026-12-12T20:15:54+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22049709",
       "published_at": "2026-12-12T18:02:51+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067477/",
       "published_at": "2026-12-12T17:40:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50420",
       "published_at": "2026-12-12T17:35:20+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12130340-03",
     "title": "דחיית הזמנת זלנסקי לביקור בקייב ואי-הזמנתו לפסגת הכלכלות המובילות",
     "summary": "נשיא ארצות הברית ציין כי יבקר באוקראינה רק לאחר השגת שלום, והסביר כי אוקראינה אינה חברה בפורום עשרים הכלכלות ולכן זלנסקי לא הוזמן לפסגה בפלורידה, בעוד ולדימיר פוטין ישתתף בה באמצעות שיחת וידאו.",
     "axis": "מדיניות חוץ ומשא ומתן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T20:36:55+00:00",
     "last_update_at": "2026-12-13T03:27:27+00:00",
     "what_is_not_verified": "אין אימות עצמאי לגבי מתכונת ההשתתפות הסופית של מנהיגי המדינות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2234173",
       "published_at": "2026-12-13T03:27:27+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/13/ukraine-war-briefing-putin-to-join-g20-via-video-call-trump-says-as-zelenskyy-slams-kyivs-absence",
       "published_at": "2026-12-13T03:20:49+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/as-soon-as-they-have-peace-ill-go-trump-responds-to-zelensky-invitation-to-visit-ukraine/",
       "published_at": "2026-12-12T20:36:55+00:00"
      }
     ],
     "places": [
      {
       "name": "דוראל, פלורידה, ארצות הברית",
       "lat": 25.8195,
       "lon": -80.3553
      }
     ]
    },
    {
     "id": "UKRAINE-12130340-04",
     "title": "הסלמת התקיפות הרוסיות בחרסון בעקבות הפסקת האש באולשקי",
     "summary": "נשיא אוקראינה טען כי הצבא הרוסי ניצל הפוגה הומניטרית באולשקי לשינוע אמצעי לחימה, והעלה את היקף התקיפות נגד אזרחים ומטרות בעיר חרסון בכעשרים וחמישה עד שלושים אחוזים.",
     "axis": "חזית הדרום - חרסון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T16:13:00+00:00",
     "last_update_at": "2026-12-12T22:45:17+00:00",
     "what_is_not_verified": "היקף התקיפות המדויק ושינוע הנשק מבוססים על טענת הנשיא האוקראיני בלבד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-forces-increased-kherson-attacks-by-up-to-30-after-oleshky-humanitarian-ceasefire-zelensky-says/",
       "published_at": "2026-12-12T22:45:17+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067470/",
       "published_at": "2026-12-12T16:13:00+00:00"
      }
     ],
     "places": [
      {
       "name": "חרסון, אוקראינה",
       "lat": 46.6401,
       "lon": 32.6144
      },
      {
       "name": "אולשקי, אוקראינה",
       "lat": 46.6261,
       "lon": 32.722
      }
     ]
    },
    {
     "id": "UKRAINE-12130340-05",
     "title": "פגיעה קשה בתחנת כוח תרמית בחרסון",
     "summary": "ראש המנהל הצבאי במחוז חרסון עדכן כי מתקפות רוסיות פגעו קשות בתחנת כוח תרמית באזור וגרמו לקשיים חמורים באספקת חשמל וחימום לתושבים.",
     "axis": "תשתיות ואנרגיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T19:55:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T19:55:00+00:00",
     "last_update_at": "2026-12-12T19:55:00+00:00",
     "what_is_not_verified": "היקף הנזק המדויק ולוחות הזמנים לתיקון.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_8f4b085b30394867",
       "url": "https://www.ukrinform.net/rubric-ato/4194643-kherson-chp-plant-devastated-by-russian-strikes-prokudin-explains-heating-and-electricity-problems.html",
       "published_at": "2026-12-12T19:55:00+00:00"
      }
     ],
     "places": [
      {
       "name": "חרסון, אוקראינה",
       "lat": 46.6401,
       "lon": 32.6144
      }
     ]
    },
    {
     "id": "UKRAINE-12130340-06",
     "title": "תקיפת כלי רכב אזרחי בכטב\"ם במחוז חרקוב",
     "summary": "אזרח בן 78 נהרג כאשר רחפן רוסי חמוש פגע במכוניתו בכפר סטרוביריבקה שבמחוז חרקוב.",
     "axis": "חזית חרקוב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T19:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T19:00:00+00:00",
     "last_update_at": "2026-12-12T19:00:00+00:00",
     "what_is_not_verified": "אין פרטים נוספים על נסיבות התקיפה המדויקות מעבר לדיווח הרשמי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4194638-russian-drone-hits-car-in-kharkiv-region-killing-78yearold-man.html",
       "published_at": "2026-12-12T19:00:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12130340-07",
     "title": "פגיעת כטב\"ם אוקראיני באזור ולויקי במחוז בלגורוד",
     "summary": "שנים עשר בני אדם נפצעו, בהם אישה וילד במצב קשה, במתקפת כלי טיס בלתי מאויש שביצעו כוחות אוקראינה במחוז בלגורוד שבשטח רוסיה.",
     "axis": "עורף רוסיה וגבול בלגורוד",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T20:08:58+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T20:08:58+00:00",
     "last_update_at": "2026-12-12T20:08:58+00:00",
     "what_is_not_verified": "זהות הנפגעים ומידת הנזק התשתיתי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/emergencies/2234145",
       "published_at": "2026-12-12T20:08:58+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12130340-08",
     "title": "התנקשות בקצין בכיר במרכז קייב",
     "summary": "בפיצוץ מכונית במרכז הבירה נהרגו בריגדיר גנרל סרגיי סירצ'נקו ושלושה אנשי צבא נוספים; החקירה העלתה כי בעל הרכב מחזיק באזרחות כפולה ונמלט מחוץ לגבולות המדינה זמן קצר קודם לפיצוץ.",
     "axis": "ביטחון פנים - קייב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T11:59:09+00:00",
     "last_update_at": "2026-12-12T11:59:09+00:00",
     "what_is_not_verified": "נתיב בריחתו הסופי של החשוד והמניעים המדויקים טרם אומתו באופן עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50409",
       "published_at": "2026-12-12T11:59:09+00:00"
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
     "id": "UKRAINE-12130340-09",
     "title": "מבצעים קרקעיים מבוססי בינה מלאכותית בצבא אוקראינה",
     "summary": "כוחות הביטחון של אוקראינה השלימו סדרת פעולות לחימה ולוגיסטיקה תוך שימוש במערכות רובוטיות קרקעיות המופעלות בינה מלאכותית.",
     "axis": "טכנולוגיה צבאית ולוחמה יבשתית",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T21:27:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T21:27:00+00:00",
     "last_update_at": "2026-12-12T21:27:00+00:00",
     "what_is_not_verified": "היקף השימוש המדויק והישגי המערכות בשטח לא אומתו באופן בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4194456-ukrainian-military-become-first-in-the-world-to-conduct-series-of-aiassisted-ground-operations.html",
       "published_at": "2026-12-12T21:27:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12130340-10",
     "title": "התקדמות בתכנון מפעל עצמאי לייצור דלק גרעיני באוקראינה",
     "summary": "ממשלת אוקראינה החלה בתכנון מתקן ייצור לדלק גרעיני בהתבסס על מרבצי האורניום במדינה ובשיתוף פעולה עם תאגיד קנדי, כחלק מעדכון האסטרטגיה האנרגטית.",
     "axis": "אנרגיה ותעשייה ביטחונית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T02:31:52+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T02:31:52+00:00",
     "last_update_at": "2026-12-13T02:31:52+00:00",
     "what_is_not_verified": "מועדי תחילת הבנייה והתקציב המאושר למפעל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-begins-designing-its-own-nuclear-fuel-production-plant/",
       "published_at": "2026-12-13T02:31:52+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12130340-11",
     "title": "התנגדות פולין והונגריה לקידום משא ומתן חקלאי להצטרפות אוקראינה לאיחוד האירופי",
     "summary": "פולין והונגריה, לצד מדינות נוספות שהביעו הסתייגות, פועלות לחסימת פתיחת פרק החקלאות בשיחות ההצטרפות של אוקראינה לאיחוד האירופי במטרה להגן על החקלאים המקומיים.",
     "axis": "מדיניות בינלאומית והאיחוד האירופי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T16:29:00+00:00",
     "last_update_at": "2026-12-13T02:14:38+00:00",
     "what_is_not_verified": "האם יושג מתווה פשרה שיאפשר פתיחת אשכולות המשא ומתן עד סוף השנה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2234169",
       "published_at": "2026-12-13T02:14:38+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067474/",
       "published_at": "2026-12-12T17:10:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067472/",
       "published_at": "2026-12-12T16:29:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12130340-12",
     "title": "הבטחה גרמנית להרחבת מערכות ההגנה האווירית לאוקראינה",
     "summary": "שר החוץ של גרמניה הצהיר כי אוקראינה צפויה לקבל בקרוב אספקה נוספת של מערכות הגנה אווירית כתוצאה מהתקדמות מגעים באירופה ומחוצה לה.",
     "axis": "סיוע צבאי בינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T17:25:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T17:25:00+00:00",
     "last_update_at": "2026-12-12T17:25:00+00:00",
     "what_is_not_verified": "סוגי המערכות ומדינות המקור הנוספות נותרו חסויים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067476/",
       "published_at": "2026-12-12T17:25:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12130340-13",
     "title": "תגבור צבאי רוסי במובלעת קלינינגרד וחשש מנשק גרעיני",
     "summary": "נשיא רוסיה הורה על תגבור הכוחות בקלינינגרד למניעת מצור, בעוד פולין התריעה מפני הימצאות נשק גרעיני טקטי במחוז ודיווחה על עלייה חדה בטיסות תובלה צבאיות רוסיות לאזור.",
     "axis": "הזירה הצפון-מזרחית והים הבלטי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T16:10:07+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T16:10:07+00:00",
     "last_update_at": "2026-12-12T16:10:07+00:00",
     "what_is_not_verified": "אימות רשמי לגבי נוכחות ראשי קרב גרעיניים פעילים במחוז.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50416",
       "published_at": "2026-12-12T16:10:07+00:00"
      }
     ],
     "places": [
      {
       "name": "קלינינגרד, רוסיה",
       "lat": 54.7046,
       "lon": 20.4566
      }
     ]
    },
    {
     "id": "UKRAINE-12130340-14",
     "title": "הקמת יחידה נורבגית למאבק בחבלה רוסית",
     "summary": "שירות ביטחון המשטרה בנורבגיה הקים יחידה ייעודית באוסלו לסיכול ניסיונות חבלה רוסיים שנועדו לפגוע בתמיכה באוקראינה, אף שלא זוהתה פעולת חבלה בפועל.",
     "axis": "ביטחון אזורי באירופה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T12:30:59+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T12:30:59+00:00",
     "last_update_at": "2026-12-12T12:30:59+00:00",
     "what_is_not_verified": "היקף מאמצי הגיוס של סוכנים בידי המודיעין הרוסי בנורבגיה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50410",
       "published_at": "2026-12-12T12:30:59+00:00"
      }
     ],
     "places": [
      {
       "name": "אוסלו, נורבגיה",
       "lat": 59.9133,
       "lon": 10.739
      }
     ]
    }
   ],
   "not_verified": [
    "טענות על הטחת צעקות ואופי השיחה הסגורה בין טראמפ לזלנסקי",
    "ההיקף המדויק של שינוע אמצעי לחימה רוסיים בזמן ההפוגה באולשקי",
    "הימצאות נשק גרעיני טקטי מוכן להפעלה במחוז קלינינגרד",
    "מעורבות ישירה של גורמי ביון רוסיים ברכב התופת שהופעל בקייב"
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
     "value": 1.082,
     "unit": "USD",
     "change_pct": -0.32,
     "source_id": "src_ecb",
     "as_of": "2026-12-11T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "הגנה על ריבונות המדינה ושחרור כל השטחים שנכבשו מאז 2014",
      "השגת שילוב מלא באיחוד האירופי ופתיחת כל אשכולות המשא ומתן עד שנת 2027",
      "הבטחת אספקה רציפה של מערכות הגנה אווירית ומיירטים להגנת האזרחים"
     ],
     "inferred": [
      "הימנעות מנחיתות אסטרטגית מול לחצי הממשל האמריקני להתפשר על תנאי כניעה במוסקבה",
      "ביסוס עצמאות בתחום האנרגיה הגרעינית והנשק לאור אי-הוודאות בסיוע החיצוני"
     ],
     "forecast": [
      "המשך התעקשות על ערבויות ביטחון ממשיות לפני הסכמה לכל הפסקת אש ארוכת טווח",
      "החרפת החיכוך המדיני מול מדינות שכנות באירופה סביב סוגיות סחר וחקלאות"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "הסכמה להפוגות אש הומניטריות מוגבלות בתקופת החגים",
      "חיזוק המוכנות הצבאית במובלעת קלינינגרד למניעת מצור או ניסיונות סיפוח",
      "הפסקת הסיוע הצבאי המערבי לקייב כתנאי להסדר"
     ],
     "inferred": [
      "ניצול הפוגות מוגבלות לשיפור עמדות טקטיות ולשינוע נשק לחזיתות השונות",
      "המשך שחיקת תשתיות האנרגיה של אוקראינה במטרה להכניע את הממשל בקייב",
      "הישענות על לחץ אמריקני שיכפה על אוקראינה הגעה למשא ומתן במוסקבה בתנאים רוסיים"
     ],
     "forecast": [
      "חידוש המתקפות בעצימות מלאה מיד בתום ימי הפסקת האש המוסכמים לחגים",
      "המשך שימוש במינוף צבאי באזור הבלטי כדי לאיים על מדינות ברית נאט\"ו"
     ]
    },
    {
     "actor": "ארצות הברית (ממשל טראמפ)",
     "declared": [
      "סיום מהיר של המלחמה כדי לעצור את מעגל ההרג ההמוני",
      "קידום עסקאות חילופי שבויים והפוגות אש לחגים",
      "אי-הזמנת אוקראינה לוועידת עשרים הכלכלות בהיעדר חברות רשמית"
     ],
     "inferred": [
      "רצון לכפות הסדר מדיני מהיר גם במחיר ויתורים אוקראיניים משמעותיים",
      "שימוש בעצירת אספקת מיירטי פטריוט כמנוף לחץ ישיר על זלנסקי"
     ],
     "forecast": [
      "הגברת הלחץ הדיפלומטי והכלכלי על קייב לנסיעה לשיחות ישירות מול פוטין",
      "הסתייגות מהרחבת ההתחייבויות הביטחוניות האמריקניות באירופה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/13/ukraine-war-briefing-putin-to-join-g20-via-video-call-trump-says-as-zelenskyy-slams-kyivs-absence",
     "accessed_at": "2026-12-13T03:40:39+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22049709",
     "accessed_at": "2026-12-13T03:40:39+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/ukraine-begins-designing-its-own-nuclear-fuel-production-plant/",
     "accessed_at": "2026-12-13T03:40:39+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067476/",
     "accessed_at": "2026-12-13T03:40:39+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2234169",
     "accessed_at": "2026-12-13T03:40:39+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50410",
     "accessed_at": "2026-12-13T03:40:39+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4194456-ukrainian-military-become-first-in-the-world-to-conduct-series-of-aiassisted-ground-operations.html",
     "accessed_at": "2026-12-13T03:40:39+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-12T15:01:55+00:00",
  "changes": {
   "UKRAINE-12130340-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הסכמה עקרונית על הפוגות אש בחגים ועסקת חילופי שבויים",
    "score": 1.0
   },
   "UKRAINE-12130340-02": {
    "kind": "new"
   },
   "UKRAINE-12130340-03": {
    "kind": "new"
   },
   "UKRAINE-12130340-04": {
    "kind": "new"
   },
   "UKRAINE-12130340-05": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "השבתת תחנת הכוח והחימום המרכזית בחרסון בעקבות תקיפות רוסיות",
    "score": 1.0
   },
   "UKRAINE-12130340-06": {
    "kind": "new"
   },
   "UKRAINE-12130340-07": {
    "kind": "new"
   },
   "UKRAINE-12130340-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "התנקשות בגנרל אוקראיני ובקצינים בפיצוץ רכב בקייב",
    "score": 1.0
   },
   "UKRAINE-12130340-09": {
    "kind": "new"
   },
   "UKRAINE-12130340-10": {
    "kind": "new"
   },
   "UKRAINE-12130340-11": {
    "kind": "possible",
    "prev": "אישור חבילת הסנקציות ה-22 של האיחוד האירופי נגד רוסיה",
    "score": 0.467
   },
   "UKRAINE-12130340-12": {
    "kind": "new"
   },
   "UKRAINE-12130340-13": {
    "kind": "new"
   },
   "UKRAINE-12130340-14": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "הקמת יחידה נורבגית לסיכול חבלות רוסיות",
    "score": 1.0
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-13T0343__north-202612130343.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-13T03:43:23+00:00",
   "window": {
    "from": "2026-12-12T03:43:23+00:00",
    "to": "2026-12-13T03:43:23+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612130343"
   },
   "summary": "בגזרה הצפונית מתמודדת ממשלת ישראל הנכנסת עם לחימה וחיכוך מתמשך בדרום לבנון ובדרום סוריה, לצד פעילות קרקעית באזור קוניטרה. במקביל, בתוך לבנון מחריף המתח הפנימי עקב לחץ אמריקאי ובינלאומי לפרוק את חזבאללה מנשקו, צעד שמעורר גל מחאות וחסימות כבישים מצד פעילי הארגון. בזירה האזורית טורקיה דורשת נסיגה ישראלית משטחים שנתפסו ומחזקת את התיאום הביטחוני שלה במזרח התיכון.",
   "fronts": [
    {
     "name": "חזית דרום לבנון",
     "status": "פעילות מבצעית ישראלית מקומית הכוללת הריסות והפעלת רחפנים לצד דיווחים על חשיפת תשתיות תת-קרקעיות"
    },
    {
     "name": "הזירה הפנים-לבנונית מול חזבאללה",
     "status": "עימות פוליטי ומחאות רחוב של תומכי הארגון בעקבות כוונה לפרקו מנשקו והעברת תיק חומרי נפץ למועצה השיפוטית"
    },
    {
     "name": "חזית דרום סוריה והחיץ",
     "status": "פשיטות ומעצרים של צה\"ל במרחב קוניטרה לצד טענות גורמים חמושים על תקיפת כוחות ישראליים"
    },
    {
     "name": "הציר המדיני טורקיה-ישראל",
     "status": "עוינות הצהרתית טורקית מול ממשלת ישראל החדשה ודרישה לנסיגה משטחים תפוסים"
    }
   ],
   "events": [
    {
     "id": "NORTH-12130343-01",
     "title": "יוזמה דיפלומטית אמריקאית לפירוק חזבאללה מנשקו",
     "summary": "ממשל ארצות הברית גיבש טיוטת יוזמה בינלאומית המיועדת לתמוך בממשלת לבנון ובצבאה לפירוק ארגונים חמושים מנשקם, לרבות חזבאללה, לצד נסיגה ישראלית וסיוע בשיקום.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T13:26:14+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T13:26:14+00:00",
     "last_update_at": "2026-12-13T00:29:27+00:00",
     "what_is_not_verified": "פרטי המסמך הסופיים ורשימת המדינות שיחתמו עליו בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_e63cae6b5eab3cae",
       "url": "https://www.aa.com.tr/en/middle-east/draft-us-initiative-proposes-international-effort-to-disarm-hezbollah-support-lebanon-report/4157151",
       "published_at": "2026-12-13T00:29:27+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_e63cae6b5eab3cae",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-hands-lebanon-plan-disarm-hezbollah",
       "published_at": "2026-12-12T19:46:04+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "fh_e63cae6b5eab3cae",
       "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/972272/lebanon-sovereignty-initiative-washingtons-plan-and-six-key-objectives/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972272",
       "published_at": "2026-12-12T15:15:00+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "fh_e63cae6b5eab3cae",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/972273/lbci-obtains-draft-of-us-led-lebanon-sovereignty-initiative/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972273",
       "published_at": "2026-12-12T14:36:50+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_e63cae6b5eab3cae",
       "url": "https://www.newarab.com/news/what-lebanon-sovereignty-initiative-us-leading",
       "published_at": "2026-12-12T13:26:14+00:00"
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
     "id": "NORTH-12130343-02",
     "title": "הפגנות וחסימות צירים בידי תומכי חזבאללה בלבנון",
     "summary": "תומכי חזבאללה חוסמים כבישים בביירות וברחבי המדינה ומפגינים יום תריסר ברציפות במחאה על העברת תיק משאית חומרי הנפץ שנתפסה בדהר אל-בידר למועצה השיפוטית.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T02:53:21+00:00",
     "last_update_at": "2026-12-12T20:56:52+00:00",
     "what_is_not_verified": "היקף האירועים המלא וזהות הנהג שדרס מפגינים לפי הדיווח",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_4bb23f339d3a8ef2",
       "url": "https://www.aa.com.tr/en/middle-east/hezbollah-supporters-block-roads-in-beirut-as-protests-enter-12th-day/4157115",
       "published_at": "2026-12-12T20:56:52+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_4bb23f339d3a8ef2",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-hands-lebanon-plan-disarm-hezbollah",
       "published_at": "2026-12-12T19:46:04+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_4bb23f339d3a8ef2",
       "url": "https://english.almanar.com.lb/article/162207/",
       "published_at": "2026-12-12T14:37:13+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "fh_4bb23f339d3a8ef2",
       "url": "https://t.me/lelotsenzura/95323",
       "published_at": "2026-12-12T02:53:21+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "דהר אל-בידר, לבנון",
       "lat": 33.8109,
       "lon": 35.7661
      }
     ]
    },
    {
     "id": "NORTH-12130343-03",
     "title": "הפגנת פעילי חזבאללה בעיר צור ודריכה על דגל ישראל",
     "summary": "פעילי חזבאללה שהפגינו בעיר צור בדרום לבנון פרסו דגל ישראל ארוך במיוחד ודרכו עליו.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T20:25:11+00:00",
     "last_update_at": "2026-12-12T20:25:11+00:00",
     "what_is_not_verified": "היקף המשתתפים באירוע",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135189",
       "published_at": "2026-12-12T20:25:11+00:00"
      }
     ],
     "places": [
      {
       "name": "צור, לבנון",
       "lat": 33.2721,
       "lon": 35.1964
      }
     ]
    },
    {
     "id": "NORTH-12130343-04",
     "title": "הטלת חומרי נפץ מרחפן ישראלי בוואדי זיבקין",
     "summary": "רחפן תקיפה ישראלי קטן הטיל חומרי נפץ באזור ואדי זיבקין בדרום לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T13:19:11+00:00",
     "last_update_at": "2026-12-12T13:19:11+00:00",
     "what_is_not_verified": "מידת הנזק או הנפגעים בהטלה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_757283cc0b5d3445",
       "url": "https://english.almanar.com.lb/article/162182/",
       "published_at": "2026-12-12T13:19:11+00:00"
      }
     ],
     "places": [
      {
       "name": "זיבקין, לבנון",
       "lat": 33.1644,
       "lon": 35.2665
      }
     ]
    },
    {
     "id": "NORTH-12130343-05",
     "title": "פעולת הריסה נרחבת של כוחות ישראליים בזוטר א-שרקיה",
     "summary": "כוחות ישראליים ביצעו פעולת הריסה נרחבת בפאתי העיירה זוטר א-שרקיה שבדרום לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T14:47:23+00:00",
     "last_update_at": "2026-12-12T14:47:23+00:00",
     "what_is_not_verified": "מהות המבנים שנהרסו והאם היו מאוישים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_dc322839ce8508b3",
       "url": "https://english.almanar.com.lb/article/162217/",
       "published_at": "2026-12-12T14:47:23+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12130343-06",
     "title": "תקיפה נגד כוחות צה\"ל באזור החיץ בדרום סוריה",
     "summary": "ארגון המכנה עצמו 'אל-מוהאג'רין האוזבקי' טען כי ביצע פעולה חמושה בהשתתפות שישה פעילים נגד כוחות צבא ישראליים באזור החיץ בדרום סוריה.",
     "axis": "סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T15:21:43+00:00",
     "last_update_at": "2026-12-12T15:21:43+00:00",
     "what_is_not_verified": "אמיתות טענת הארגון בדבר ביצוע התקיפה ותוצאותיה בשטח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50415",
       "published_at": "2026-12-12T15:21:43+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12130343-07",
     "title": "מעצר חמישה אזרחים סורים בידי כוחות ישראליים בקוניטרה",
     "summary": "כוחות צה\"ל ביצעו פשיטה קרקעית בדרום מחוז קוניטרה בסוריה ועצרו חמישה צעירים סורים.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T17:57:27+00:00",
     "last_update_at": "2026-12-12T17:57:27+00:00",
     "what_is_not_verified": "זהות העצורים והסיבה למעצרם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-army-abducts-5-young-syrians-in-southern-quneitra-province/4157036",
       "published_at": "2026-12-12T17:57:27+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12130343-08",
     "title": "טורקיה דורשת מישראל לסגת משטחים שכבשה",
     "summary": "לאחר חילופי השלטון בישראל פרסמה טורקיה הודעות המבקרות את הממשלה החדשה ודורשות נסיגה מהשטחים שנתפסו.",
     "axis": "מעורבות טורקיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T15:35:00+00:00",
     "last_update_at": "2026-12-12T15:35:00+00:00",
     "what_is_not_verified": "האם המסר הועבר בצינורות ישירים מעבר להודעות פומביות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_ynet",
       "url": "https://www.ynet.co.il/news/article/hkuszacxqe",
       "published_at": "2026-12-12T15:35:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12130343-09",
     "title": "מעצר בכיר בארגון דאעש בסוריה",
     "summary": "שירותי המודיעין בסוריה עצרו בכיר בארגון דאעש במסגרת מבצעים לאיתור מפקדי הארגון.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T21:29:27+00:00",
     "last_update_at": "2026-12-12T21:29:27+00:00",
     "what_is_not_verified": "זהות הבכיר והמיקום המדויק שבו נתפס",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syria-arrests-senior-member-of-daesh-terrorist-group/4157132",
       "published_at": "2026-12-12T21:29:27+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת ארגון אל-מוהאג'רין האוזבקי בדבר תקיפת כוחות צה\"ל באזור החיץ",
    "זהות העצורים הסורים במחוז קוניטרה ומטרת שהותם",
    "זהות הדורס באירוע דריסת מפגיני חזבאללה בביירות",
    "פרטי הטיוטה המלאים וההסכמות הבינלאומיות של יוזמת הריבונות הלבנונית"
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
     "actor": "ישראל",
     "declared": [
      "הגנה על גבולות המדינה והתמודדות עם חזיתות הלחימה השונות",
      "הגדלת היקף הגיוס לצבא כדי לתת מענה למצוקת כוח האדם"
     ],
     "inferred": [
      "שימור אזורי חיץ ביטחוניים לאורך הגבולות הצפוניים למניעת התקפות",
      "סיכול התבססות חמושים ותשתיות טרור בדרום לבנון ובדרום סוריה"
     ],
     "forecast": [
      "המשך פעילות ממוקדת של כוחות קרקעיים ואוויריים בדרום סוריה ודרום לבנון",
      "הכרעה במחלוקות הפנימיות בממשלה בנוגע לעתיד רצועות הביטחון בגבולות"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "התנגדות להחלטות ממשלת לבנון המגבילות את פעילותו הצבאית",
      "דרישה לביטול העברת תיק חומרי הנפץ למועצה השיפוטית ושחרור עצוריו"
     ],
     "inferred": [
      "שמירה על מאגרי הנשק והמעמד הצבאי מול לחצים בינלאומיים ומקומיים",
      "הפעלת לחץ אזרחי ורחוב בביירות כדי להרתיע את הממשלה הלבנונית"
     ],
     "forecast": [
      "המשך החרפת מחאות הרחוב וחסימות הצירים במוקדי הכוח שלו בלבנון"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "החלת סמכות המדינה וצבאה על כלל שטח המדינה"
     ],
     "inferred": [
      "הסתמכות על תמיכה ויוזמות בינלאומיות לצורך ריסון חזבאללה והשגת נסיגה ישראלית",
      "ניסיון להימנע מהידרדרות למלחמת אזרחים פנימית"
     ],
     "forecast": [
      "התגברות המתיחות השלטונית אל מול התנגדות גוברת מצד חזבאללה"
     ]
    },
    {
     "actor": "טורקיה",
     "declared": [
      "דרישה מישראל לסגת מהשטחים שכבשה",
      "חיזוק הסכמי הגנה אזוריים ושיתופי פעולה צבאיים ותעשייתיים"
     ],
     "inferred": [
      "הפעלת לחץ דיפלומטי על ישראל בזירה האזורית והסורית",
      "ביסוס השפעה ביטחונית ומדינית מול אתגרים אזוריים"
     ],
     "forecast": [
      "המשך הקו הלעומתי כלפי צעדי ישראל בגבול הצפוני ובסוריה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/162217/",
     "accessed_at": "2026-12-13T03:43:23+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/syria-arrests-senior-member-of-daesh-terrorist-group/4157132",
     "accessed_at": "2026-12-13T03:43:23+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/lebanon-news/972273/lbci-obtains-draft-of-us-led-lebanon-sovereignty-initiative/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972273",
     "accessed_at": "2026-12-13T03:43:23+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-hands-lebanon-plan-disarm-hezbollah",
     "accessed_at": "2026-12-13T03:43:23+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/what-lebanon-sovereignty-initiative-us-leading",
     "accessed_at": "2026-12-13T03:43:23+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135189",
     "accessed_at": "2026-12-13T03:43:23+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50415",
     "accessed_at": "2026-12-13T03:43:23+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95323",
     "accessed_at": "2026-12-13T03:43:23+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hkuszacxqe",
     "accessed_at": "2026-12-13T03:43:23+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-12T15:11:15+00:00",
  "changes": {
   "NORTH-12130343-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "גיבוש יוזמה בין-לאומית לחיזוק ריבונות ממשלת לבנון",
    "score": 1.0
   },
   "NORTH-12130343-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנות וחסימות צירים של תומכי חיזבאללה בביירות וסביבתה",
    "score": 1.0
   },
   "NORTH-12130343-03": {
    "kind": "new"
   },
   "NORTH-12130343-04": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "הטלת חומרי נפץ מרחפן ישראלי בוואדי זיבקין",
    "score": 1.0
   },
   "NORTH-12130343-05": {
    "kind": "new"
   },
   "NORTH-12130343-06": {
    "kind": "possible",
    "prev": "תקיפות והריסות של צה\"ל בדרום לבנון",
    "score": 0.467
   },
   "NORTH-12130343-07": {
    "kind": "new"
   },
   "NORTH-12130343-08": {
    "kind": "new"
   },
   "NORTH-12130343-09": {
    "kind": "new"
   }
  }
 }
};
