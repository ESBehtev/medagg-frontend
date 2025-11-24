import { Card, Tag, Typography, Space, Button, Tooltip, Image } from "antd";
import { RightOutlined, FileImageOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Text } = Typography;

const licenseMap = {
  open: { code: "OA", color: "blue", label: "Open Access" },
  ccby: { code: "CC", color: "green", label: "Creative Commons BY" },
  noncommercial: { code: "NC", color: "orange", label: "Non-Commercial" },
  restricted: { code: "RS", color: "red", label: "Restricted Access" },
  unknown: { code: "?", color: "default", label: "Unknown License" },
};

export default function DatasetCard({ data, onMore }) {
  const navigate = useNavigate();
  const {
    title,
    description,
    recordCount,
    datasetSizeMB,
    createdAt,
    tags,
    license,
    thumbnail,
  } = data;

  const lic = licenseMap[license] || licenseMap.unknown;

  return (
    <Card
      className="dataset-preview-card"
      hoverable
      style={{
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        transition: "all 0.25s ease",
      }}
    >
      <div style={{ display: "flex", gap: 16 }}>
        {/* Preview image */}
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 10,
            background: "#f3f4f6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt={title}
              width={72}
              height={72}
              style={{ objectFit: "cover" }}
              preview={false}
            />
          ) : (
            <FileImageOutlined style={{ fontSize: 34, color: "#aaa" }} />
          )}
        </div>

        {/* Text content */}
        <div style={{ flex: 1 }}>
          <Typography.Title level={4} style={{ marginBottom: 4 }}>
            {title}
          </Typography.Title>

          <Text type="secondary" style={{ fontSize: "0.9rem" }}>
            {recordCount ?? "?"} записей •{" "}
            {datasetSizeMB ? (datasetSizeMB / 1024).toFixed(1) + " GB" : "?"} •{" "}
            {new Date(createdAt).getFullYear()}
          </Text>

          <p style={{ color: "#555", marginTop: 10 }}>
            {description.length > 150
              ? description.slice(0, 150) + "..."
              : description}
          </p>

          <Space wrap style={{ marginTop: 10 }}>
            {tags.slice(0, 3).map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}

            <Tooltip title={lic.label}>
              <Tag color={lic.color}>{lic.code}</Tag>
            </Tooltip>
          </Space>

          <Button
            type="link"
            icon={<RightOutlined />}
            style={{ marginTop: 10, paddingLeft: 0 }}
            onClick={() => navigate(`/datasets/${data.id}`)}
          >
            Подробнее
          </Button>


          {/* <Button
            type="link"
            icon={<RightOutlined />}
            style={{ marginTop: 10, paddingLeft: 0 }}
            onClick={() => navigate(`/datasets/${data.id}`)}
          >
            Подробнее
          </Button> */}


          {/* <Button
            type="link"
            icon={<RightOutlined />}
            style={{
              marginTop: 10,
              paddingLeft: 0,
            }}
            onClick={() => onMore(data)}
          >
            Подробнее
          </Button> */}
        </div>
      </div>
    </Card>
  );
}
