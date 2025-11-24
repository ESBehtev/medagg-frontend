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

export default function SearchPage() {
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState([]);
    const [results, setResults] = useState(datasets);
    const [selectedDataset, setSelectedDataset] = useState(null);

    // Поиск + фильтрация
    useEffect(() => {
        const q = query.toLowerCase();

        const filtered = datasets.filter((ds) => {
            const matchQuery =
                !q ||
                ds.title.toLowerCase().includes(q) ||
                ds.description.toLowerCase().includes(q) ||
                ds.tags.some((t) => t.toLowerCase().includes(q));

            const matchFilter =
                filters.length === 0 ||
                filters.some((f) => ds.tags.includes(f));

            return matchQuery && matchFilter;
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
