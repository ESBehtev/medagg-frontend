import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Tag, Typography, Space, Button, Table, Tabs, Image, Modal, List, Divider } from "antd";
import { DownloadOutlined, LinkOutlined, FolderOutlined, FileOutlined, FileZipOutlined, LeftOutlined, RightOutlined } from "@ant-design/icons";

import datasets from "../mock/datasets";

const { Title, Text } = Typography;

// Генерация примера данных для предпросмотра
function generatePreviewData(dataset) {
    const previewCount = Math.min(5, dataset.recordCount);
    const data = [];
    
    for (let i = 0; i < previewCount; i++) {
        data.push({
            key: i + 1,
            id: i + 1,
            filename: `${dataset.anatomicalArea.toLowerCase()}_sample_${String(i + 1).padStart(4, "0")}.${getFileExtension(dataset.modalities)}`,
            modality: dataset.modalities?.[0] || "N/A",
            size: `${((dataset.datasetSizeMB / dataset.recordCount) * (0.8 + Math.random() * 0.4)).toFixed(2)} MB`,
            status: i % 2 === 0 ? "✓" : "✓",
        });
    }
    
    return data;
}

// Генерация колонок для таблицы предпросмотра
function generatePreviewColumns(dataset, onFileClick) {
    return [
        {
            title: "#",
            dataIndex: "id",
            key: "id",
            width: 60,
        },
        {
            title: "Имя файла",
            dataIndex: "filename",
            key: "filename",
            ellipsis: true,
            render: (text, record) => (
                <Button
                    type="link"
                    style={{ padding: 0, height: "auto" }}
                    onClick={() => onFileClick(record)}
                >
                    {text}
                </Button>
            ),
        },
        {
            title: "Модальность",
            dataIndex: "modality",
            key: "modality",
            width: 120,
        },
        {
            title: "Размер",
            dataIndex: "size",
            key: "size",
            width: 100,
        },
        {
            title: "Статус",
            dataIndex: "status",
            key: "status",
            width: 80,
            align: "center",
        },
    ];
}

// Получение расширения файла на основе модальности
function getFileExtension(modalities) {
    const extensionMap = {
        MRI: "nii",
        CT: "dcm",
        Xray: "dcm",
        Ultrasound: "dcm",
        Microscopy: "tif",
        Dermatoscopy: "jpg",
        WGS: "vcf",
        EEG: "edf",
        ECG: "edf",
    };
    
    return extensionMap[modalities?.[0]] || "dat";
}

// Генерация данных для изображений
function generateImagesData(dataset) {
    const previewCount = Math.min(10, dataset.recordCount);
    const data = [];
    
    for (let i = 0; i < previewCount; i++) {
        const ext = getFileExtension(dataset.modalities);
        data.push({
            key: i + 1,
            id: i + 1,
            filename: `${dataset.anatomicalArea.toLowerCase()}_image_${String(i + 1).padStart(4, "0")}.${ext}`,
            thumbnail: `https://picsum.photos/seed/${dataset.id}-img-${i}/150/150`,
            size: `${((dataset.datasetSizeMB / dataset.recordCount) * (0.8 + Math.random() * 0.4)).toFixed(2)} MB`,
            format: ext.toUpperCase(),
            modality: dataset.modalities?.[0] || "N/A",
        });
    }
    
    return data;
}

// Генерация данных для масок
function generateMasksData(dataset) {
    const previewCount = Math.min(10, dataset.recordCount);
    const data = [];
    
    for (let i = 0; i < previewCount; i++) {
        const ext = getFileExtension(dataset.modalities);
        data.push({
            key: i + 1,
            id: i + 1,
            filename: `${dataset.anatomicalArea.toLowerCase()}_mask_${String(i + 1).padStart(4, "0")}.${ext}`,
            thumbnail: `https://picsum.photos/seed/${dataset.id}-mask-${i}/150/150`,
            size: `${((dataset.datasetSizeMB / dataset.recordCount) * 0.3 * (0.8 + Math.random() * 0.4)).toFixed(2)} MB`,
            format: ext.toUpperCase(),
            modality: dataset.modalities?.[0] || "N/A",
        });
    }
    
    return data;
}

// Колонки для таблицы изображений/масок
function generateFileTableColumns() {
    return [
        {
            title: "#",
            dataIndex: "id",
            key: "id",
            width: 60,
        },
        {
            title: "Превью",
            dataIndex: "thumbnail",
            key: "thumbnail",
            width: 100,
            render: (url) => (
                <Image
                    src={url}
                    alt="Preview"
                    width={60}
                    height={60}
                    style={{ objectFit: "cover", borderRadius: 4 }}
                    preview={{
                        mask: "Просмотр",
                    }}
                />
            ),
        },
        {
            title: "Имя файла",
            dataIndex: "filename",
            key: "filename",
            ellipsis: true,
        },
        {
            title: "Формат",
            dataIndex: "format",
            key: "format",
            width: 80,
        },
        {
            title: "Размер",
            dataIndex: "size",
            key: "size",
            width: 100,
        },
    ];
}

// Генерация списка фрагментов (архивов) для больших датасетов
function generateDatasetFragments(dataset) {
    const totalSizeGB = dataset.datasetSizeMB / 1024;
    const fragmentSizeGB = 10; // Максимальный размер одного архива в GB
    const numberOfFragments = Math.ceil(totalSizeGB / fragmentSizeGB);
    
    const fragments = [];
    
    for (let i = 1; i <= numberOfFragments; i++) {
        // Вычисляем размер текущего фрагмента
        const isLastFragment = i === numberOfFragments;
        const fragmentSize = isLastFragment
            ? totalSizeGB - (numberOfFragments - 1) * fragmentSizeGB
            : fragmentSizeGB;
        
        // Вычисляем примерное количество записей в фрагменте
        const recordsPerFragment = Math.floor(dataset.recordCount / numberOfFragments);
        const startRecord = (i - 1) * recordsPerFragment + 1;
        const endRecord = isLastFragment
            ? dataset.recordCount
            : i * recordsPerFragment;
        
        fragments.push({
            id: i,
            filename: `${dataset.title.replace(/\s+/g, "_")}_part_${String(i).padStart(2, "0")}.zip`,
            sizeGB: parseFloat(fragmentSize.toFixed(2)),
            sizeMB: (fragmentSize * 1024).toFixed(2),
            records: {
                start: startRecord,
                end: endRecord,
                count: endRecord - startRecord + 1
            },
            downloadLink: `/api/download/${dataset.id}/fragment/${i}`
        });
    }
    
    return fragments;
}

// Генерация содержимого файла на основе его типа и имени
function generateFileContent(filename, dataset) {
    const ext = filename.split(".").pop().toLowerCase();
    
    if (ext === "json") {
        if (filename.includes("annotations")) {
            return JSON.stringify({
                version: "1.0",
                dataset_id: dataset.id,
                total_samples: dataset.recordCount,
                annotations_format: "COCO",
                categories: [
                    { id: 1, name: dataset.anatomicalArea || "category_1" },
                    { id: 2, name: "normal" },
                    { id: 3, name: "abnormal" }
                ],
                samples: [
                    {
                        id: 1,
                        filename: `${dataset.anatomicalArea.toLowerCase()}_sample_0001.${getFileExtension(dataset.modalities)}`,
                        category_id: 1,
                        bbox: [100, 100, 200, 200]
                    },
                    {
                        id: 2,
                        filename: `${dataset.anatomicalArea.toLowerCase()}_sample_0002.${getFileExtension(dataset.modalities)}`,
                        category_id: 2,
                        bbox: [150, 150, 250, 250]
                    }
                ]
            }, null, 2);
        } else if (filename.includes("dataset_info") || filename.includes("info")) {
            return JSON.stringify({
                dataset_name: dataset.title,
                description: dataset.description,
                version: "1.0",
                created_at: dataset.createdAt,
                total_records: dataset.recordCount,
                size_mb: dataset.datasetSizeMB,
                modalities: dataset.modalities || [],
                ml_tasks: dataset.mlTasks || [],
                anatomical_area: dataset.anatomicalArea || "N/A",
                license: dataset.license,
                contributors: ["Research Team"],
                citation: `Please cite: ${dataset.title} (${new Date(dataset.createdAt).getFullYear()})`
            }, null, 2);
        }
    } else if (ext === "md" || ext === "txt") {
        if (filename.toLowerCase().includes("readme")) {
            return `# ${dataset.title}

## Описание

${dataset.description}

## Характеристики датасета

- **Количество записей:** ${dataset.recordCount.toLocaleString()}
- **Размер:** ${(dataset.datasetSizeMB / 1024).toFixed(2)} GB
- **Дата создания:** ${new Date(dataset.createdAt).toLocaleDateString("ru-RU")}
- **Анатомическая область:** ${dataset.anatomicalArea || "N/A"}

## Модальности

${(dataset.modalities || []).map(m => `- ${m}`).join("\n")}

## ML-задачи

${(dataset.mlTasks || []).map(t => `- ${t}`).join("\n")}

## Структура данных

\`\`\`
/dataset_root
  /images
  /labels
    annotations.json
    masks/
  /metadata
\`\`\`

## Лицензия

${dataset.license}

## Использование

Этот датасет предназначен для исследований в области медицинской визуализации и машинного обучения.

## Контакты

Для вопросов и предложений обращайтесь к команде проекта.
`;
        }
    }
    
    return `Содержимое файла ${filename}`;
}

// Интерактивный компонент структуры файлов
function InteractiveFileStructure({ dataset, onFolderClick, onFileClick }) {
    // Стиль для интерактивных папок (кликабельных)
    const interactiveFolderStyle = {
        padding: "4px 8px",
        cursor: "pointer",
        borderRadius: 4,
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        transition: "all 0.2s",
        userSelect: "none",
        color: "#1890ff",
        fontWeight: 500,
        border: "1px solid transparent",
    };
    
    // Стиль для кликабельных файлов
    const interactiveFileStyle = {
        padding: "4px 8px",
        cursor: "pointer",
        borderRadius: 4,
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        transition: "all 0.2s",
        userSelect: "none",
        color: "#52c41a",
        fontWeight: 400,
        border: "1px solid transparent",
    };
    
    // Стиль для неинтерактивных папок и файлов
    const fileStyle = {
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "2px 4px",
        color: "#595959",
    };

    return (
        <div
            style={{
                background: "#f7f7f7",
                padding: 16,
                borderRadius: 8,
                fontSize: 14,
                fontFamily: "Monaco, 'Courier New', monospace",
                lineHeight: "1.8",
            }}
        >
            <div style={fileStyle}>
                <FolderOutlined style={{ color: "#8c8c8c" }} />
                /dataset_root
            </div>
            <div style={{ marginLeft: 16 }}>
                <div
                    style={interactiveFolderStyle}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#e6f7ff";
                        e.currentTarget.style.borderColor = "#1890ff";
                        e.currentTarget.style.boxShadow = "0 2px 4px rgba(24, 144, 255, 0.2)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "";
                        e.currentTarget.style.borderColor = "transparent";
                        e.currentTarget.style.boxShadow = "";
                    }}
                    onClick={() => onFolderClick("images")}
                >
                    <FolderOutlined style={{ color: "#1890ff", fontSize: 16 }} />
                    <span style={{ textDecoration: "underline" }}>/images</span>
                </div>
                <div style={{ marginLeft: 32, color: "#666", display: "flex", alignItems: "center", gap: 6 }}>
                    <FileOutlined />
                    {dataset.modalities?.[0] || "data"}*.{getFileExtension(dataset.modalities)}
                </div>
            </div>
            <div style={{ marginLeft: 16 }}>
                <div style={fileStyle}>
                    <FolderOutlined style={{ color: "#8c8c8c" }} />
                    /labels
                </div>
                <div style={{ marginLeft: 32 }}>
                    <div
                        style={interactiveFileStyle}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "#f6ffed";
                            e.currentTarget.style.borderColor = "#52c41a";
                            e.currentTarget.style.boxShadow = "0 2px 4px rgba(82, 196, 26, 0.2)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "";
                            e.currentTarget.style.borderColor = "transparent";
                            e.currentTarget.style.boxShadow = "";
                        }}
                        onClick={() => onFileClick("annotations.json")}
                    >
                        <FileOutlined style={{ color: "#52c41a" }} />
                        <span style={{ textDecoration: "underline" }}>annotations.json</span>
                    </div>
                    <div
                        style={interactiveFolderStyle}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "#e6f7ff";
                            e.currentTarget.style.borderColor = "#1890ff";
                            e.currentTarget.style.boxShadow = "0 2px 4px rgba(24, 144, 255, 0.2)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "";
                            e.currentTarget.style.borderColor = "transparent";
                            e.currentTarget.style.boxShadow = "";
                        }}
                        onClick={() => onFolderClick("masks")}
                    >
                        <FolderOutlined style={{ color: "#1890ff", fontSize: 16 }} />
                        <span style={{ textDecoration: "underline" }}>masks/</span>
                    </div>
                </div>
            </div>
            <div style={{ marginLeft: 16 }}>
                <div style={fileStyle}>
                    <FolderOutlined style={{ color: "#8c8c8c" }} />
                    /metadata
                </div>
                <div style={{ marginLeft: 32 }}>
                    <div
                        style={interactiveFileStyle}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "#f6ffed";
                            e.currentTarget.style.borderColor = "#52c41a";
                            e.currentTarget.style.boxShadow = "0 2px 4px rgba(82, 196, 26, 0.2)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "";
                            e.currentTarget.style.borderColor = "transparent";
                            e.currentTarget.style.boxShadow = "";
                        }}
                        onClick={() => onFileClick("dataset_info.json")}
                    >
                        <FileOutlined style={{ color: "#52c41a" }} />
                        <span style={{ textDecoration: "underline" }}>dataset_info.json</span>
                    </div>
                    <div
                        style={interactiveFileStyle}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "#f6ffed";
                            e.currentTarget.style.borderColor = "#52c41a";
                            e.currentTarget.style.boxShadow = "0 2px 4px rgba(82, 196, 26, 0.2)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "";
                            e.currentTarget.style.borderColor = "transparent";
                            e.currentTarget.style.boxShadow = "";
                        }}
                        onClick={() => onFileClick("README.md")}
                    >
                        <FileOutlined style={{ color: "#52c41a" }} />
                        <span style={{ textDecoration: "underline" }}>README.md</span>
                    </div>
                </div>
            </div>
            <div style={{ marginLeft: 16 }}>
                <div style={fileStyle}>
                    <FolderOutlined style={{ color: "#8c8c8c" }} />
                    /scripts
                </div>
                <div style={{ marginLeft: 32 }}>
                    <div style={fileStyle}>
                        <FileOutlined />
                        preprocess.py
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function DatasetPage() {
    const { id } = useParams();
    const [dataset, setDataset] = useState(null);
    const [selectedFolder, setSelectedFolder] = useState(null);
    const [previewModalVisible, setPreviewModalVisible] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [fileContentModalVisible, setFileContentModalVisible] = useState(false);
    const [selectedFileName, setSelectedFileName] = useState(null);
    const [fileContent, setFileContent] = useState("");
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const found = datasets.find((d) => d.id === Number(id));
        setDataset(found);
        setSelectedFolder(null); // Сбрасываем выбор при смене датасета
        setPreviewModalVisible(false);
        setSelectedFile(null);
        setFileContentModalVisible(false);
        setSelectedFileName(null);
        setFileContent("");
        setCurrentImageIndex(0);
    }, [id]);

    if (!dataset) return <h2>Датасет не найден</h2>;

    const handleFolderClick = (folderType) => {
        setSelectedFolder(folderType);
    };

    const handleBack = () => {
        setSelectedFolder(null);
    };

    const handleFileClick = (fileRecord) => {
        setSelectedFile(fileRecord);
        setPreviewModalVisible(true);
    };

    const handleCloseModal = () => {
        setPreviewModalVisible(false);
        setSelectedFile(null);
    };

    const handleStructureFileClick = (filename) => {
        setSelectedFileName(filename);
        setFileContent(generateFileContent(filename, dataset));
        setFileContentModalVisible(true);
    };

    const handleCloseFileContentModal = () => {
        setFileContentModalVisible(false);
        setSelectedFileName(null);
        setFileContent("");
    };

    // Генерация списка изображений для предпросмотра
    const previewImages = generateImagesData(dataset);

    const handlePreviousImage = () => {
        setCurrentImageIndex((prev) => (prev === 0 ? previewImages.length - 1 : prev - 1));
    };

    const handleNextImage = () => {
        setCurrentImageIndex((prev) => (prev === previewImages.length - 1 ? 0 : prev + 1));
    };

    return (
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            {/* ==================== TITLE ==================== */}
            <Title level={2}>{dataset.title}</Title>

            <Space size={8} wrap>
                {dataset.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                ))}
                <Tag color="blue">ID: {dataset.id}</Tag>
            </Space>

            {/* ==================== DESCRIPTION ==================== */}
            <p
                style={{
                    marginTop: 16,
                    fontSize: 16,
                    color: "#555",
                    whiteSpace: "pre-wrap", // <— ТЕКСТ ВСЕГДА ПОЛНЫЙ
                }}
            >
                {dataset.description}
            </p>

            {/* ==================== BUTTONS ==================== */}
            <Space style={{ marginTop: 16 }}>
                <Button
                    type="primary"
                    size="large"
                    icon={<DownloadOutlined />}
                    href={dataset.downloadLink}
                >
                    Скачать датасет
                </Button>

                <Button
                    size="large"
                    icon={<LinkOutlined />}
                    href={dataset.externalLink}
                    target="_blank"
                >
                    Открыть оригинал
                </Button>
            </Space>

            {/* ==================== METADATA ==================== */}
            <Card title="Характеристики" style={{ marginTop: 25 }}>
                <Space direction="vertical" size={6}>
                    <Text><b>Количество записей:</b> {dataset.recordCount}</Text>

                    <Text>
                        <b>Размер:</b>{" "}
                        {(dataset.datasetSizeMB / 1024).toFixed(2)} GB
                    </Text>

                    <Text>
                        <b>Дата создания:</b>{" "}
                        {new Date(dataset.createdAt).toLocaleDateString("ru-RU")}
                    </Text>

                    {dataset.modalities?.length > 0 && (
                        <div style={{ marginTop: 12 }}>
                            <b>Модальности:</b>
                            <Space wrap style={{ marginLeft: 10 }}>
                                {dataset.modalities.map((m) => (
                                    <Tag color="purple" key={m}>{m}</Tag>
                                ))}
                            </Space>
                        </div>
                    )}

                    {dataset.mlTasks?.length > 0 && (
                        <div style={{ marginTop: 12 }}>
                            <b>ML-задачи:</b>
                            <Space wrap style={{ marginLeft: 10 }}>
                                {dataset.mlTasks.map((task) => (
                                    <Tag color="green" key={task}>{task}</Tag>
                                ))}
                            </Space>
                        </div>
                    )}

                    {/* ЛИЦЕНЗИЯ */}
                    <div style={{ marginTop: 12 }}>
                        <b>Лицензия:</b>{" "}
                        <Tag color={dataset.license === "open" ? "green" : "red"}>
                            {dataset.license}
                        </Tag>
                    </div>
                </Space>
            </Card>

            {/* ==================== DATA PREVIEW SECTION ==================== */}
            <Title level={3} style={{ marginTop: 35 }}>
                Предпросмотр данных
            </Title>

            <Card>
                <div
                    style={{
                        position: "relative",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        minHeight: 500,
                        background: "#f5f5f5",
                        borderRadius: 8,
                        padding: 20,
                    }}
                >
                    {/* Кнопка "Назад" */}
                    <Button
                        type="primary"
                        shape="circle"
                        icon={<LeftOutlined />}
                        onClick={handlePreviousImage}
                        style={{
                            position: "absolute",
                            left: 20,
                            zIndex: 10,
                            width: 50,
                            height: 50,
                            fontSize: 20,
                        }}
                    />

                    {/* Изображение */}
                    <div style={{ maxWidth: "80%", maxHeight: "100%" }}>
                        <Image
                            src={previewImages[currentImageIndex]?.thumbnail}
                            alt={previewImages[currentImageIndex]?.filename}
                            style={{
                                maxWidth: "100%",
                                maxHeight: 500,
                                objectFit: "contain",
                                borderRadius: 8,
                            }}
                            preview={false}
                        />
                        <div style={{ textAlign: "center", marginTop: 16 }}>
                            <Text strong>{previewImages[currentImageIndex]?.filename}</Text>
                            <br />
                            <Text type="secondary" style={{ fontSize: 12 }}>
                                {currentImageIndex + 1} из {previewImages.length}
                            </Text>
                        </div>
                    </div>

                    {/* Кнопка "Вперед" */}
                    <Button
                        type="primary"
                        shape="circle"
                        icon={<RightOutlined />}
                        onClick={handleNextImage}
                        style={{
                            position: "absolute",
                            right: 20,
                            zIndex: 10,
                            width: 50,
                            height: 50,
                            fontSize: 20,
                        }}
                    />
                </div>
            </Card>

            {/* ==================== DATASET FRAGMENTS SECTION ==================== */}
            {(dataset.datasetSizeMB / 1024) > 50 && (
                <>
                    <Title level={3} style={{ marginTop: 35 }}>
                        Фрагменты датасета
                    </Title>
                    <Card>
                        <Text type="secondary" style={{ display: "block", marginBottom: 16 }}>
                            Датасет разделён на фрагменты для удобной загрузки. Каждый архив содержит максимум 10 GB данных.
                        </Text>
                        <div
                            style={{
                                maxHeight: 400,
                                overflowY: "auto",
                                paddingRight: 8,
                            }}
                        >
                            <List
                                itemLayout="horizontal"
                                dataSource={generateDatasetFragments(dataset)}
                                renderItem={(fragment) => (
                                    <List.Item
                                        style={{
                                            padding: "12px 0",
                                            borderBottom: "1px solid #f0f0f0",
                                        }}
                                        actions={[
                                            <Button
                                                type="primary"
                                                icon={<DownloadOutlined />}
                                                href={fragment.downloadLink}
                                                key="download"
                                            >
                                                Скачать
                                            </Button>,
                                        ]}
                                    >
                                        <List.Item.Meta
                                            avatar={
                                                <FileZipOutlined
                                                    style={{
                                                        fontSize: 24,
                                                        color: "#1890ff",
                                                    }}
                                                />
                                            }
                                            title={
                                                <Space>
                                                    <Text strong>{fragment.filename}</Text>
                                                    <Tag color="blue">
                                                        {fragment.sizeGB} GB
                                                    </Tag>
                                                </Space>
                                            }
                                            description={
                                                <Space direction="vertical" size={4} style={{ fontSize: 12 }}>
                                                    <Text type="secondary">
                                                        Размер: {fragment.sizeMB} MB
                                                    </Text>
                                                    <Text type="secondary">
                                                        Записи: {fragment.records.start.toLocaleString()} - {fragment.records.end.toLocaleString()} 
                                                        {" "}({fragment.records.count.toLocaleString()} записей)
                                                    </Text>
                                                </Space>
                                            }
                                        />
                                    </List.Item>
                                )}
                            />
                        </div>
                        <Divider style={{ margin: "16px 0" }} />
                        <Text type="secondary" style={{ fontSize: 12 }}>
                            Всего фрагментов: {generateDatasetFragments(dataset).length}
                            {" • "}
                            Общий размер: {(dataset.datasetSizeMB / 1024).toFixed(2)} GB
                        </Text>
                    </Card>
                </>
            )}

            {/* ==================== FILE STRUCTURE SECTION ==================== */}
            <Title level={3} style={{ marginTop: 35 }}>
                Структура файлов
            </Title>

            <Card>
                <div>
                    {!selectedFolder ? (
                        <>
                            <Text type="secondary" style={{ display: "block", marginBottom: 16 }}>
                                Организация файлов в датасете. Нажмите на папку (синие) для просмотра содержимого или на файл (зеленые) для просмотра его содержимого.
                            </Text>
                            <InteractiveFileStructure
                                dataset={dataset}
                                onFolderClick={handleFolderClick}
                                onFileClick={handleStructureFileClick}
                            />
                        </>
                    ) : (
                        <div>
                            <Space style={{ marginBottom: 16 }}>
                                <Button type="link" onClick={handleBack}>
                                    ← Назад к структуре
                                </Button>
                                <Text strong>
                                    <FolderOutlined style={{ marginRight: 4 }} />
                                    {selectedFolder === "images" ? "/images" : "/labels/masks"}
                                </Text>
                            </Space>
                            <Text type="secondary" style={{ display: "block", marginBottom: 16 }}>
                                {selectedFolder === "images"
                                    ? `Изображения датасета (показано ${Math.min(10, dataset.recordCount)} из ${dataset.recordCount.toLocaleString()})`
                                    : `Маски датасета (показано ${Math.min(10, dataset.recordCount)} из ${dataset.recordCount.toLocaleString()})`}
                            </Text>
                            <Table
                                dataSource={
                                    selectedFolder === "images"
                                        ? generateImagesData(dataset)
                                        : generateMasksData(dataset)
                                }
                                columns={generateFileTableColumns()}
                                pagination={{
                                    pageSize: 5,
                                    showSizeChanger: false,
                                    showTotal: (total) => `Всего: ${total}`,
                                }}
                                size="small"
                            />
                        </div>
                    )}
                    <Modal
                        title={selectedFileName ? `Просмотр файла: ${selectedFileName}` : "Просмотр файла"}
                        open={fileContentModalVisible}
                        onCancel={handleCloseFileContentModal}
                        footer={[
                            <Button key="close" onClick={handleCloseFileContentModal}>
                                Закрыть
                            </Button>,
                        ]}
                        width={800}
                    >
                        <div
                            style={{
                                maxHeight: 500,
                                overflow: "auto",
                                background: "#f5f5f5",
                                padding: 16,
                                borderRadius: 8,
                            }}
                        >
                            {selectedFileName?.endsWith(".json") ? (
                                <pre
                                    style={{
                                        margin: 0,
                                        fontSize: 13,
                                        fontFamily: "Monaco, 'Courier New', monospace",
                                        whiteSpace: "pre-wrap",
                                        wordBreak: "break-word",
                                    }}
                                >
                                    {fileContent}
                                </pre>
                            ) : (
                                <pre
                                    style={{
                                        margin: 0,
                                        fontSize: 13,
                                        fontFamily: "Monaco, 'Courier New', monospace",
                                        whiteSpace: "pre-wrap",
                                        wordBreak: "break-word",
                                    }}
                                >
                                    {fileContent}
                                </pre>
                            )}
                        </div>
                    </Modal>
                </div>
            </Card>

            {/* Удаленный модал для таблицы данных (если нужен в будущем) */}
            <Modal
                title={selectedFile ? `Просмотр: ${selectedFile.filename}` : "Просмотр файла"}
                open={previewModalVisible}
                onCancel={handleCloseModal}
                footer={[
                    <Button key="close" onClick={handleCloseModal}>
                        Закрыть
                    </Button>,
                ]}
                width={600}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        minHeight: 300,
                        background: "#f5f5f5",
                        borderRadius: 8,
                        fontSize: 18,
                        color: "#666",
                    }}
                >
                    изображение
                </div>
                {selectedFile && (
                    <div style={{ marginTop: 16 }}>
                        <Text type="secondary">
                            <b>Файл:</b> {selectedFile.filename}
                        </Text>
                        <br />
                        <Text type="secondary">
                            <b>Размер:</b> {selectedFile.size}
                        </Text>
                        <br />
                        <Text type="secondary">
                            <b>Модальность:</b> {selectedFile.modality}
                        </Text>
                    </div>
                )}
            </Modal>
        </div>
    );
}
