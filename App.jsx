// import { useState, useEffect } from "react";
// import { Typography, Row, Col } from "antd";
// import SearchSection from "./components/SearchSection";
// import FiltersPanel from "./components/FiltersPanel";
// import DatasetCard from "./components/DatasetCard";
// import "./index.css";

// const { Title } = Typography;

// const datasets = [
//   {
//     id: 1,
//     title: "MRI головного мозга (n=1200)",
//     description:
//       "Анонимизированные МРТ-сканы пациентов с неврологическими патологиями. Включает T1, T2, FLAIR.",
//     externalLink: "https://example.com/original/mri-brain",
//     downloadLink: "/api/download/mri-brain",
//     recordCount: 1200,
//     datasetSizeMB: 42300,

//     anatomicalArea: "Brain",

//     modalities: ["MRI", "T1", "T2", "FLAIR"],
//     mlTasks: ["classification", "segmentation"],

//     tags: ["невро", "изображения", "сканы"],

//     license: "open",

//     createdAt: "2024-01-10T10:00:00Z",

//     thumbnail: "https://med24krd.ru/wp-content/uploads/2020/03/rasshifrovka-mrt-golovnogo-mozga-5.jpg",
//   },
//   {
//     id: 2,
//     title: "Геномные данные рака груди",
//     description:
//       "Полногеномное секвенирование опухолей молочной железы. Форматы: VCF, BAM.",
//     externalLink: "https://example.com/brca",
//     downloadLink: "/api/download/brca",
//     recordCount: 850,
//     datasetSizeMB: 1800000,

//     anatomicalArea: "Breast",

//     modalities: ["WGS"],
//     mlTasks: ["variant-calling", "classification"],

//     tags: ["геномика", "рак груди", "онкология"],

//     license: "noncommercial",

//     createdAt: "2023-08-12T10:10:00Z",

//     thumbnail: "https://medconsonline.com/src/Frontend/Files/Cache/blog_list_1080_360/src/Frontend/Files/MediaLibrary/09/brustkrebs1125x750.jpg",
//   },
// ];


// export default function App() {
//   const [query, setQuery] = useState("");
//   const [filters, setFilters] = useState([]);
//   const [results, setResults] = useState(datasets);

//   useEffect(() => {
//     const q = query.toLowerCase();

//     const filtered = datasets.filter((ds) => {
//       const matchQuery =
//         !q ||
//         ds.title.toLowerCase().includes(q) ||
//         ds.description.toLowerCase().includes(q) ||
//         ds.tags.some((t) => t.toLowerCase().includes(q));

//       const matchFilter =
//         filters.length === 0 ||
//         filters.some((ff) => ds.tags.some((t) => t.toLowerCase().includes(ff)));

//       return matchQuery && matchFilter;
//     });

//     setResults(filtered);
//   }, [query, filters]);

//   return (
//     <div style={{ maxWidth: 1300, margin: "0 auto", padding: 20 }}>
//       <Title level={2} style={{ textAlign: "center", marginBottom: 20 }}>
//         Поиск медицинских датасетов
//       </Title>

//       <Row gutter={20} align="start">

//         {/* Левый столбец */}
//         <Col xs={24} lg={16}>
//           <SearchSection query={query} setQuery={setQuery} />

//           <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
//             {results.map((ds) => (
//               <Col xs={24} md={12} key={ds.id}>
//                 <DatasetCard
//                   data={ds}
//                   expanded={true}   // Всегда раскрыта
//                   onExpand={() => { }} // Не требуется
//                   onTagClick={(tag) => setQuery(tag)}
//                 />
//               </Col>
//             ))}
//           </Row>
//         </Col>

//         {/* Правый столбец */}
//         <Col xs={24} lg={8}>
//           <div style={{ position: "sticky", top: 20 }}>
//             <FiltersPanel filters={filters} setFilters={setFilters} />
//           </div>
//         </Col>

//       </Row>
//     </div>
//   );
// }


import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./layout/AppLayout";

import SearchPage from "./pages/SearchPage";
import DatasetsPage from "./pages/DatasetsPage";
import ProfilePage from "./pages/ProfilePage";
import DatasetPage from "./pages/DatasetPage";

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/search" />} />
          <Route path="/search" element={<SearchPage />} />

          {/* Новый роут */}
          <Route path="/datasets" element={<DatasetsPage />} />
          <Route path="/datasets/:id" element={<DatasetPage />} />

          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}
