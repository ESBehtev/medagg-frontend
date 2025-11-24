import { useState, useEffect } from "react";
import { Row, Col } from "antd";

import DatasetCard from "../components/DatasetCard"; // путь подправь если нужно
import FiltersPanel from "../components/FiltersPanel"; // если есть
import SearchSection from "../components/SearchSection"; // если есть

// Временные данные — потом заменим на API
// import datasets from "../mock/datasets"; // или прямо массив сюда

const datasets = [
    {
        id: 1,
        title: "MRI головного мозга (n=1200)",
        description:
            "Анонимизированные МРТ-сканы пациентов с неврологическими патологиями. Включает T1, T2, FLAIR.",
        externalLink: "https://example.com/original/mri-brain",
        downloadLink: "/api/download/mri-brain",
        recordCount: 1200,
        datasetSizeMB: 42300,

        anatomicalArea: "Brain",

        modalities: ["MRI", "T1", "T2", "FLAIR"],
        mlTasks: ["classification", "segmentation"],

        tags: ["невро", "изображения", "сканы"],

        license: "open",

        createdAt: "2024-01-10T10:00:00Z",

        thumbnail: "https://med24krd.ru/wp-content/uploads/2020/03/rasshifrovka-mrt-golovnogo-mozga-5.jpg",
    },
    {
        id: 2,
        title: "Геномные данные рака груди",
        description:
            "Полногеномное секвенирование опухолей молочной железы. Форматы: VCF, BAM.",
        externalLink: "https://example.com/brca",
        downloadLink: "/api/download/brca",
        recordCount: 850,
        datasetSizeMB: 1800000,

        anatomicalArea: "Breast",

        modalities: ["WGS"],
        mlTasks: ["variant-calling", "classification"],

        tags: ["геномика", "рак груди", "онкология"],

        license: "noncommercial",

        createdAt: "2023-08-12T10:10:00Z",

        thumbnail: "https://medconsonline.com/src/Frontend/Files/Cache/blog_list_1080_360/src/Frontend/Files/MediaLibrary/09/brustkrebs1125x750.jpg",
    },
];

// Функция для определения формата данных на основе модальности
function getDataFormat(modalities) {
    const formatMap = {
        MRI: ["nii", "dcm"],
        CT: ["dcm", "nii"],
        "T1": ["nii", "dcm"],
        "T2": ["nii", "dcm"],
        FLAIR: ["nii", "dcm"],
        Xray: ["dcm", "png", "jpg"],
        "X-ray": ["dcm", "png", "jpg"],
        Ultrasound: ["dcm", "jpg"],
        Microscopy: ["tif", "png"],
        Dermatoscopy: ["jpg", "png"],
        WGS: ["vcf", "bam"],
        VCF: ["vcf"],
        BAM: ["bam"],
        EEG: ["edf"],
        ECG: ["edf"],
    };

    const formats = new Set();
    modalities?.forEach((mod) => {
        const modFormats = formatMap[mod] || ["dcm"]; // По умолчанию DICOM для медицинских данных
        modFormats.forEach((fmt) => formats.add(fmt));
    });

    return Array.from(formats);
}

// Проверка соответствия формата
function matchesFormat(dataset, selectedFormats) {
    if (!selectedFormats || selectedFormats.length === 0) return true;
    
    const datasetFormats = getDataFormat(dataset.modalities);
    
    // Общие форматы, которые могут быть в любых датасетах (метаданные, аннотации)
    // Если выбраны только общие форматы, проверяем их отдельно
    const commonFormats = ["csv", "json", "h5"];
    const onlyCommonFormats = selectedFormats.every((fmt) => commonFormats.includes(fmt));
    
    if (onlyCommonFormats) {
        // Если выбраны только общие форматы, считаем что они есть во всех датасетах
        return true;
    }
    
    // Проверяем, есть ли выбранный формат среди форматов датасета
    return selectedFormats.some((fmt) => {
        // Общие форматы разрешаем всегда (для метаданных)
        if (commonFormats.includes(fmt)) {
            return true;
        }
        // Проверяем основные форматы данных
        return datasetFormats.includes(fmt) || fmt === "nii2"; // nii2 считается частью NIfTI
    });
}

// Проверка соответствия даты
function matchesDateRange(dataset, dateRange) {
    if (!dateRange) return true;

    const datasetDate = new Date(dataset.createdAt);
    const datasetYear = datasetDate.getFullYear();

    switch (dateRange) {
        case "2024-2025":
            return datasetYear >= 2024;
        case "2023":
            return datasetYear === 2023;
        case "before-2023":
            return datasetYear < 2023;
        default:
            return true;
    }
}

// Проверка соответствия размера
function matchesSizeRange(dataset, sizeRange) {
    if (!sizeRange) return true;

    const sizeGB = dataset.datasetSizeMB / 1024;

    switch (sizeRange) {
        case "0-1":
            return sizeGB < 1;
        case "1-10":
            return sizeGB >= 1 && sizeGB < 10;
        case "10-50":
            return sizeGB >= 10 && sizeGB < 50;
        case "50-100":
            return sizeGB >= 50 && sizeGB < 100;
        case "100+":
            return sizeGB >= 100;
        default:
            return true;
    }
}

// Проверка соответствия количества записей
function matchesRecordRange(dataset, recordRange) {
    if (!recordRange) return true;

    const records = dataset.recordCount;

    switch (recordRange) {
        case "0-1000":
            return records < 1000;
        case "1000-5000":
            return records >= 1000 && records < 5000;
        case "5000-10000":
            return records >= 5000 && records < 10000;
        case "10000-20000":
            return records >= 10000 && records < 20000;
        case "20000+":
            return records >= 20000;
        default:
            return true;
    }
}

export default function SearchPage() {
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState({
        type: [],
        pathology: [],
        dateRange: null,
        sizeRange: null,
        recordRange: null,
        formats: [],
    });
    const [results, setResults] = useState(datasets);
    const [selectedDataset, setSelectedDataset] = useState(null);

    // Поиск + фильтрация
    useEffect(() => {
        const q = query.toLowerCase();

        const filtered = datasets.filter((ds) => {
            // Поиск по тексту
            const matchQuery =
                !q ||
                ds.title.toLowerCase().includes(q) ||
                ds.description.toLowerCase().includes(q) ||
                ds.tags.some((t) => t.toLowerCase().includes(q));

            // Фильтр по типу
            const matchType = !filters.type || filters.type.length === 0 || 
                filters.type.some((f) => ds.tags.includes(f));

            // Фильтр по патологии
            const matchPathology = !filters.pathology || filters.pathology.length === 0 || 
                filters.pathology.some((f) => ds.tags.includes(f));

            // Новые фильтры
            const matchDate = matchesDateRange(ds, filters.dateRange);
            const matchSize = matchesSizeRange(ds, filters.sizeRange);
            const matchRecords = matchesRecordRange(ds, filters.recordRange);
            const matchFormat = matchesFormat(ds, filters.formats);

            return matchQuery && matchType && matchPathology && matchDate && matchSize && matchRecords && matchFormat;
        });

        setResults(filtered);
    }, [query, filters]);

    return (
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
            <Row gutter={20} align="start">
                {/* ===================== LEFT COLUMN ===================== */}
                <Col xs={24} lg={16}>
                    {/* Поиск */}
                    <SearchSection query={query} setQuery={setQuery} />

                    {/* Сетка карточек */}
                    <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
                        {results.map((ds) => (
                            <Col xs={24} md={12} key={ds.id}>
                                <DatasetCard data={ds} onMore={setSelectedDataset} />
                            </Col>
                        ))}
                    </Row>
                </Col>

                {/* ===================== RIGHT COLUMN ===================== */}
                <Col xs={24} lg={8}>
                    <div style={{ position: "sticky", top: 20 }}>
                        <FiltersPanel filters={filters} setFilters={setFilters} />
                    </div>
                </Col>
            </Row>
        </div>
    );
}
