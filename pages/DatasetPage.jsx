import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Tag, Typography, Space, Button } from "antd";
import { DownloadOutlined, LinkOutlined } from "@ant-design/icons";

import datasets from "../mock/datasets";

const { Title, Text } = Typography;

export default function DatasetPage() {
    const { id } = useParams();
    const [dataset, setDataset] = useState(null);

    useEffect(() => {
        const found = datasets.find((d) => d.id === Number(id));
        setDataset(found);
    }, [id]);

    if (!dataset) return <h2>Датасет не найден</h2>;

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

            {/* ==================== UNIVERSAL FILE PREVIEW ==================== */}
            <Title level={3} style={{ marginTop: 35 }}>
                Предпросмотр структуры данных
            </Title>

            <Card>
                <pre
                    style={{
                        background: "#f7f7f7",
                        padding: 12,
                        borderRadius: 8,
                        fontSize: 14
                    }}
                >
                    {`
/root
  /images
  /labels
  metadata.json
`}
                </pre>
            </Card>
        </div>
    );
}
