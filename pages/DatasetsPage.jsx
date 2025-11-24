import { Row, Col } from "antd";
import DatasetCard from "../components/DatasetCard";
import datasets from "../mock/datasets";
import { useNavigate } from "react-router-dom";

export default function DatasetsPage() {
    return (
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
            <h1 style={{ marginBottom: 20 }}>Все датасеты</h1>

            <Row gutter={[16, 16]}>
                {datasets.map((ds) => (
                    <Col
                        key={ds.id}
                        xs={24}   // мобильный — 1 колонка
                        sm={12}   // планшет — 2 колонки
                        md={12}
                        lg={8}    // ноут/desktop — 3 колонки
                        xl={8}
                    >
                        <DatasetCard
                            data={ds}
                            onMore={(d) => navigate(`/datasets/${d.id}`)}
                        />
                    </Col>
                ))}
            </Row>
        </div>
    );
}
