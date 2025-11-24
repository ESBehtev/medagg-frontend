const datasets = [
    {
        "id": 1,
        "title": "Dataset #1 — Clinical Study",
        "description": "Automatically generated dataset description number 1. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/1",
        "downloadLink": "/api/download/1",
        "recordCount": 5748,
        "datasetSizeMB": 280417,
        "anatomicalArea": "Kidney",
        "modalities": [
            "MRI",
            "T2"
        ],
        "mlTasks": [
            "anomaly detection"
        ],
        "tags": [
            "tag1",
            "ai"
        ],
        "license": "restricted",
        "createdAt": "2024-11-13",
        "thumbnail": "https://picsum.photos/seed/1/300/200"
    },
    {
        "id": 2,
        "title": "Dataset #2 — Imaging Study",
        "description": "Automatically generated dataset description number 2. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/2",
        "downloadLink": "/api/download/2",
        "recordCount": 16266,
        "datasetSizeMB": 489452,
        "anatomicalArea": "Eye",
        "modalities": [
            "CT"
        ],
        "mlTasks": [
            "detection"
        ],
        "tags": [
            "tag2",
            "research"
        ],
        "license": "ccby",
        "createdAt": "2025-08-09",
        "thumbnail": "https://picsum.photos/seed/2/300/200"
    },
    {
        "id": 3,
        "title": "Dataset #3 — Genomics Study",
        "description": "Automatically generated dataset description number 3. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/3",
        "downloadLink": "/api/download/3",
        "recordCount": 1462,
        "datasetSizeMB": 292228,
        "anatomicalArea": "Skin",
        "modalities": [
            "CT"
        ],
        "mlTasks": [
            "classification"
        ],
        "tags": [
            "tag3",
            "research"
        ],
        "license": "noncommercial",
        "createdAt": "2023-12-27",
        "thumbnail": "https://picsum.photos/seed/3/300/200"
    },
    {
        "id": 4,
        "title": "Dataset #4 — Imaging Study",
        "description": "Automatically generated dataset description number 4. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/4",
        "downloadLink": "/api/download/4",
        "recordCount": 8292,
        "datasetSizeMB": 117320,
        "anatomicalArea": "Brain",
        "modalities": [
            "Dermatoscopy"
        ],
        "mlTasks": [
            "classification"
        ],
        "tags": [
            "tag4",
            "ai"
        ],
        "license": "restricted",
        "createdAt": "2024-09-10",
        "thumbnail": "https://picsum.photos/seed/4/300/200"
    },
    {
        "id": 5,
        "title": "Dataset #5 — Imaging Study",
        "description": "Automatically generated dataset description number 5. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/5",
        "downloadLink": "/api/download/5",
        "recordCount": 1054,
        "datasetSizeMB": 252229,
        "anatomicalArea": "Breast",
        "modalities": [
            "Ultrasound"
        ],
        "mlTasks": [
            "clustering"
        ],
        "tags": [
            "tag5",
            "ai"
        ],
        "license": "open",
        "createdAt": "2025-05-23",
        "thumbnail": "https://picsum.photos/seed/5/300/200"
    },
    {
        "id": 6,
        "title": "Dataset #6 — Imaging Study",
        "description": "Automatically generated dataset description number 6. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/6",
        "downloadLink": "/api/download/6",
        "recordCount": 19096,
        "datasetSizeMB": 217998,
        "anatomicalArea": "Lung",
        "modalities": [
            "MRI",
            "T1"
        ],
        "mlTasks": [
            "classification"
        ],
        "tags": [
            "tag6",
            "data"
        ],
        "license": "open",
        "createdAt": "2023-10-28",
        "thumbnail": "https://picsum.photos/seed/6/300/200"
    },
    {
        "id": 7,
        "title": "Dataset #7 — Clinical Study",
        "description": "Automatically generated dataset description number 7. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/7",
        "downloadLink": "/api/download/7",
        "recordCount": 15473,
        "datasetSizeMB": 161441,
        "anatomicalArea": "Brain",
        "modalities": [
            "CT"
        ],
        "mlTasks": [
            "regression"
        ],
        "tags": [
            "tag7",
            "ai"
        ],
        "license": "noncommercial",
        "createdAt": "2024-07-05",
        "thumbnail": "https://picsum.photos/seed/7/300/200"
    },
    {
        "id": 8,
        "title": "Dataset #8 — Clinical Study",
        "description": "Automatically generated dataset description number 8. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/8",
        "downloadLink": "/api/download/8",
        "recordCount": 257,
        "datasetSizeMB": 249695,
        "anatomicalArea": "Lung",
        "modalities": [
            "CT"
        ],
        "mlTasks": [
            "anomaly detection"
        ],
        "tags": [
            "tag8",
            "data"
        ],
        "license": "ccby",
        "createdAt": "2025-11-28",
        "thumbnail": "https://picsum.photos/seed/8/300/200"
    },
    {
        "id": 9,
        "title": "Dataset #9 — Signals Study",
        "description": "Automatically generated dataset description number 9. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/9",
        "downloadLink": "/api/download/9",
        "recordCount": 2558,
        "datasetSizeMB": 34310,
        "anatomicalArea": "Eye",
        "modalities": [
            "Microscopy"
        ],
        "mlTasks": [
            "anomaly detection"
        ],
        "tags": [
            "tag9",
            "research"
        ],
        "license": "open",
        "createdAt": "2023-10-23",
        "thumbnail": "https://picsum.photos/seed/9/300/200"
    },
    {
        "id": 10,
        "title": "Dataset #10 — Imaging Study",
        "description": "Automatically generated dataset description number 10. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/10",
        "downloadLink": "/api/download/10",
        "recordCount": 10547,
        "datasetSizeMB": 38492,
        "anatomicalArea": "Brain",
        "modalities": [
            "X-ray"
        ],
        "mlTasks": [
            "classification"
        ],
        "tags": [
            "tag10",
            "medical"
        ],
        "license": "open",
        "createdAt": "2024-11-13",
        "thumbnail": "https://picsum.photos/seed/10/300/200"
    },
    {
        "id": 11,
        "title": "Dataset #11 — Genomics Study",
        "description": "Automatically generated dataset description number 11. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/11",
        "downloadLink": "/api/download/11",
        "recordCount": 7706,
        "datasetSizeMB": 236456,
        "anatomicalArea": "Lung",
        "modalities": [
            "EEG"
        ],
        "mlTasks": [
            "anomaly detection"
        ],
        "tags": [
            "tag11",
            "medical"
        ],
        "license": "ccby",
        "createdAt": "2025-07-23",
        "thumbnail": "https://picsum.photos/seed/11/300/200"
    },
    {
        "id": 12,
        "title": "Dataset #12 — Genomics Study",
        "description": "Automatically generated dataset description number 12. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/12",
        "downloadLink": "/api/download/12",
        "recordCount": 16520,
        "datasetSizeMB": 78637,
        "anatomicalArea": "Heart",
        "modalities": [
            "CT"
        ],
        "mlTasks": [
            "anomaly detection"
        ],
        "tags": [
            "tag12",
            "medical"
        ],
        "license": "restricted",
        "createdAt": "2023-11-22",
        "thumbnail": "https://picsum.photos/seed/12/300/200"
    },
    {
        "id": 13,
        "title": "Dataset #13 — Clinical Study",
        "description": "Automatically generated dataset description number 13. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/13",
        "downloadLink": "/api/download/13",
        "recordCount": 12839,
        "datasetSizeMB": 321853,
        "anatomicalArea": "Skin",
        "modalities": [
            "Dermatoscopy"
        ],
        "mlTasks": [
            "detection"
        ],
        "tags": [
            "tag13",
            "data"
        ],
        "license": "restricted",
        "createdAt": "2024-12-16",
        "thumbnail": "https://picsum.photos/seed/13/300/200"
    },
    {
        "id": 14,
        "title": "Dataset #14 — Signals Study",
        "description": "Automatically generated dataset description number 14. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/14",
        "downloadLink": "/api/download/14",
        "recordCount": 3816,
        "datasetSizeMB": 267498,
        "anatomicalArea": "Eye",
        "modalities": [
            "CT"
        ],
        "mlTasks": [
            "detection"
        ],
        "tags": [
            "tag14",
            "data"
        ],
        "license": "ccby",
        "createdAt": "2025-07-27",
        "thumbnail": "https://picsum.photos/seed/14/300/200"
    },
    {
        "id": 15,
        "title": "Dataset #15 — Signals Study",
        "description": "Automatically generated dataset description number 15. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/15",
        "downloadLink": "/api/download/15",
        "recordCount": 8117,
        "datasetSizeMB": 447083,
        "anatomicalArea": "Eye",
        "modalities": [
            "X-ray"
        ],
        "mlTasks": [
            "classification"
        ],
        "tags": [
            "tag15",
            "research"
        ],
        "license": "noncommercial",
        "createdAt": "2023-08-25",
        "thumbnail": "https://picsum.photos/seed/15/300/200"
    },
    {
        "id": 16,
        "title": "Dataset #16 — Genomics Study",
        "description": "Automatically generated dataset description number 16. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/16",
        "downloadLink": "/api/download/16",
        "recordCount": 17760,
        "datasetSizeMB": 178190,
        "anatomicalArea": "Breast",
        "modalities": [
            "ECG"
        ],
        "mlTasks": [
            "anomaly detection"
        ],
        "tags": [
            "tag16",
            "research"
        ],
        "license": "noncommercial",
        "createdAt": "2024-08-25",
        "thumbnail": "https://picsum.photos/seed/16/300/200"
    },
    {
        "id": 17,
        "title": "Dataset #17 — Clinical Study",
        "description": "Automatically generated dataset description number 17. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/17",
        "downloadLink": "/api/download/17",
        "recordCount": 15179,
        "datasetSizeMB": 315069,
        "anatomicalArea": "Breast",
        "modalities": [
            "MRI",
            "T2"
        ],
        "mlTasks": [
            "detection"
        ],
        "tags": [
            "tag17",
            "research"
        ],
        "license": "open",
        "createdAt": "2025-01-24",
        "thumbnail": "https://picsum.photos/seed/17/300/200"
    },
    {
        "id": 18,
        "title": "Dataset #18 — Genomics Study",
        "description": "Automatically generated dataset description number 18. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/18",
        "downloadLink": "/api/download/18",
        "recordCount": 16379,
        "datasetSizeMB": 50122,
        "anatomicalArea": "Brain",
        "modalities": [
            "CT"
        ],
        "mlTasks": [
            "anomaly detection"
        ],
        "tags": [
            "tag18",
            "research"
        ],
        "license": "open",
        "createdAt": "2023-11-28",
        "thumbnail": "https://picsum.photos/seed/18/300/200"
    },
    {
        "id": 19,
        "title": "Dataset #19 — Genomics Study",
        "description": "Automatically generated dataset description number 19. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/19",
        "downloadLink": "/api/download/19",
        "recordCount": 19143,
        "datasetSizeMB": 226058,
        "anatomicalArea": "Kidney",
        "modalities": [
            "X-ray"
        ],
        "mlTasks": [
            "detection"
        ],
        "tags": [
            "tag19",
            "ai"
        ],
        "license": "ccby",
        "createdAt": "2024-01-23",
        "thumbnail": "https://picsum.photos/seed/19/300/200"
    },
    {
        "id": 20,
        "title": "Dataset #20 — Clinical Study",
        "description": "Automatically generated dataset description number 20. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/20",
        "downloadLink": "/api/download/20",
        "recordCount": 13497,
        "datasetSizeMB": 113147,
        "anatomicalArea": "Kidney",
        "modalities": [
            "Microscopy"
        ],
        "mlTasks": [
            "detection"
        ],
        "tags": [
            "tag20",
            "data"
        ],
        "license": "open",
        "createdAt": "2025-02-21",
        "thumbnail": "https://picsum.photos/seed/20/300/200"
    },
    {
        "id": 21,
        "title": "Dataset #21 — Imaging Study",
        "description": "Automatically generated dataset description number 21. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/21",
        "downloadLink": "/api/download/21",
        "recordCount": 535,
        "datasetSizeMB": 40356,
        "anatomicalArea": "Heart",
        "modalities": [
            "ECG"
        ],
        "mlTasks": [
            "regression"
        ],
        "tags": [
            "tag21",
            "research"
        ],
        "license": "restricted",
        "createdAt": "2023-07-18",
        "thumbnail": "https://picsum.photos/seed/21/300/200"
    },
    {
        "id": 22,
        "title": "Dataset #22 — Clinical Study",
        "description": "Automatically generated dataset description number 22. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/22",
        "downloadLink": "/api/download/22",
        "recordCount": 2043,
        "datasetSizeMB": 66187,
        "anatomicalArea": "Breast",
        "modalities": [
            "EEG"
        ],
        "mlTasks": [
            "segmentation"
        ],
        "tags": [
            "tag22",
            "data"
        ],
        "license": "noncommercial",
        "createdAt": "2024-11-19",
        "thumbnail": "https://picsum.photos/seed/22/300/200"
    },
    {
        "id": 23,
        "title": "Dataset #23 — Imaging Study",
        "description": "Automatically generated dataset description number 23. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/23",
        "downloadLink": "/api/download/23",
        "recordCount": 13549,
        "datasetSizeMB": 289706,
        "anatomicalArea": "Brain",
        "modalities": [
            "MRI",
            "T1"
        ],
        "mlTasks": [
            "regression"
        ],
        "tags": [
            "tag23",
            "medical"
        ],
        "license": "ccby",
        "createdAt": "2025-04-28",
        "thumbnail": "https://picsum.photos/seed/23/300/200"
    },
    {
        "id": 24,
        "title": "Dataset #24 — Genomics Study",
        "description": "Automatically generated dataset description number 24. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/24",
        "downloadLink": "/api/download/24",
        "recordCount": 17340,
        "datasetSizeMB": 498805,
        "anatomicalArea": "Breast",
        "modalities": [
            "MRI",
            "T2"
        ],
        "mlTasks": [
            "clustering"
        ],
        "tags": [
            "tag24",
            "data"
        ],
        "license": "ccby",
        "createdAt": "2023-12-17",
        "thumbnail": "https://picsum.photos/seed/24/300/200"
    },
    {
        "id": 25,
        "title": "Dataset #25 — Imaging Study",
        "description": "Automatically generated dataset description number 25. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/25",
        "downloadLink": "/api/download/25",
        "recordCount": 1330,
        "datasetSizeMB": 494471,
        "anatomicalArea": "Brain",
        "modalities": [
            "MRI",
            "T1"
        ],
        "mlTasks": [
            "detection"
        ],
        "tags": [
            "tag25",
            "data"
        ],
        "license": "noncommercial",
        "createdAt": "2024-12-17",
        "thumbnail": "https://picsum.photos/seed/25/300/200"
    },
    {
        "id": 26,
        "title": "Dataset #26 — Signals Study",
        "description": "Automatically generated dataset description number 26. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/26",
        "downloadLink": "/api/download/26",
        "recordCount": 8402,
        "datasetSizeMB": 196087,
        "anatomicalArea": "Eye",
        "modalities": [
            "WGS"
        ],
        "mlTasks": [
            "segmentation"
        ],
        "tags": [
            "tag26",
            "ai"
        ],
        "license": "open",
        "createdAt": "2025-12-24",
        "thumbnail": "https://picsum.photos/seed/26/300/200"
    },
    {
        "id": 27,
        "title": "Dataset #27 — Clinical Study",
        "description": "Automatically generated dataset description number 27. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/27",
        "downloadLink": "/api/download/27",
        "recordCount": 3640,
        "datasetSizeMB": 253425,
        "anatomicalArea": "Breast",
        "modalities": [
            "Ultrasound"
        ],
        "mlTasks": [
            "regression"
        ],
        "tags": [
            "tag27",
            "research"
        ],
        "license": "ccby",
        "createdAt": "2023-10-15",
        "thumbnail": "https://picsum.photos/seed/27/300/200"
    },
    {
        "id": 28,
        "title": "Dataset #28 — Signals Study",
        "description": "Automatically generated dataset description number 28. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/28",
        "downloadLink": "/api/download/28",
        "recordCount": 14537,
        "datasetSizeMB": 340520,
        "anatomicalArea": "Skin",
        "modalities": [
            "Microscopy"
        ],
        "mlTasks": [
            "regression"
        ],
        "tags": [
            "tag28",
            "research"
        ],
        "license": "open",
        "createdAt": "2024-06-18",
        "thumbnail": "https://picsum.photos/seed/28/300/200"
    },
    {
        "id": 29,
        "title": "Dataset #29 — Clinical Study",
        "description": "Automatically generated dataset description number 29. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/29",
        "downloadLink": "/api/download/29",
        "recordCount": 8661,
        "datasetSizeMB": 67413,
        "anatomicalArea": "Breast",
        "modalities": [
            "Dermatoscopy"
        ],
        "mlTasks": [
            "regression"
        ],
        "tags": [
            "tag29",
            "medical"
        ],
        "license": "restricted",
        "createdAt": "2025-09-22",
        "thumbnail": "https://picsum.photos/seed/29/300/200"
    },
    {
        "id": 30,
        "title": "Dataset #30 — Clinical Study",
        "description": "Automatically generated dataset description number 30. Includes high‑quality medical data for ML research.",
        "externalLink": "https://example.com/dataset/30",
        "downloadLink": "/api/download/30",
        "recordCount": 14834,
        "datasetSizeMB": 424059,
        "anatomicalArea": "Eye",
        "modalities": [
            "Ultrasound"
        ],
        "mlTasks": [
            "anomaly detection"
        ],
        "tags": [
            "tag30",
            "data"
        ],
        "license": "open",
        "createdAt": "2023-05-09",
        "thumbnail": "https://picsum.photos/seed/30/300/200"
    }
];

export default datasets;