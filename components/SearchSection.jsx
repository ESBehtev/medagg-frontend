import { Input, Button, Space, Card } from "antd";
import { SearchOutlined } from "@ant-design/icons";

export default function SearchSection({ query, setQuery }) {
  return (
    <Card>
      <Space direction="vertical" style={{ width: "100%" }}>
        <Input
          size="large"
          placeholder="Например: кардиология, MRI, онкология..."
          prefix={<SearchOutlined />}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onPressEnter={() => setQuery(query.trim())}
        />
        <Button
          type="primary"
          block
          size="large"
          onClick={() => setQuery(query.trim())}
        >
          Найти датасеты
        </Button>
      </Space>
    </Card>
  );
}
