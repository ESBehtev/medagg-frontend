import { Card, Collapse, Checkbox } from "antd";

const { Panel } = Collapse;

export default function FiltersPanel({ filters, setFilters }) {
  const allFilters = {
    type: [
      { label: "Изображения (MRI, CT)", value: "imaging" },
      { label: "Геномика", value: "genomics" },
      { label: "Клинические записи", value: "clinical" },
      { label: "Носимые устройства", value: "wearable" },
    ],
    pathology: [
      { label: "Онкология", value: "cancer" },
      { label: "Нейро", value: "neuro" },
      { label: "Кардиология", value: "cardio" },
      { label: "COVID-19", value: "covid" },
    ],
  };

  const clearFilters = () => setFilters([]);

  const handleChange = (checkedValues) => setFilters(checkedValues);

  return (
    <Card
      title="Фильтры"
      extra={
        <a style={{ cursor: "pointer" }} onClick={clearFilters}>
          Очистить
        </a>
      }
      bodyStyle={{ maxHeight: 400, overflowY: "auto" }}
    >
      <Collapse bordered={false} defaultActiveKey={[]}>
        <Panel header="Тип данных" key="1">
          <Checkbox.Group
            style={{ display: "flex", flexDirection: "column" }}
            value={filters}
            onChange={handleChange}
          >
            {allFilters.type.map((f) => (
              <Checkbox key={f.value} value={f.value}>
                {f.label}
              </Checkbox>
            ))}
          </Checkbox.Group>
        </Panel>

        <Panel header="Патология" key="2">
          <Checkbox.Group
            style={{ display: "flex", flexDirection: "column" }}
            value={filters}
            onChange={handleChange}
          >
            {allFilters.pathology.map((f) => (
              <Checkbox key={f.value} value={f.value}>
                {f.label}
              </Checkbox>
            ))}
          </Checkbox.Group>
        </Panel>
      </Collapse>
    </Card>
  );
}
