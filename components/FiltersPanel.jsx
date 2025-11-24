import { Card, Collapse, Checkbox, Radio } from "antd";
import { useState, useEffect } from "react";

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
    dateRange: [
      { label: "2024-2025", value: "2024-2025" },
      { label: "2023", value: "2023" },
      { label: "2022 и ранее", value: "before-2023" },
    ],
    sizeRange: [
      { label: "До 1 GB", value: "0-1" },
      { label: "1-10 GB", value: "1-10" },
      { label: "10-50 GB", value: "10-50" },
      { label: "50-100 GB", value: "50-100" },
      { label: "Более 100 GB", value: "100+" },
    ],
    recordRange: [
      { label: "До 1,000", value: "0-1000" },
      { label: "1,000-5,000", value: "1000-5000" },
      { label: "5,000-10,000", value: "5000-10000" },
      { label: "10,000-20,000", value: "10000-20000" },
      { label: "Более 20,000", value: "20000+" },
    ],
    formats: [
      { label: "DICOM (.dcm)", value: "dcm" },
      { label: "NIfTI (.nii, .nii.gz)", value: "nii" },
      { label: "PNG (.png)", value: "png" },
      { label: "JPEG (.jpg, .jpeg)", value: "jpg" },
      { label: "TIFF (.tif, .tiff)", value: "tif" },
      { label: "VCF (.vcf)", value: "vcf" },
      { label: "BAM (.bam)", value: "bam" },
      { label: "EDF (.edf)", value: "edf" },
      { label: "CSV (.csv)", value: "csv" },
      { label: "JSON (.json)", value: "json" },
      { label: "HDF5 (.h5, .hdf5)", value: "h5" },
      { label: "NIfTI-2 (.nii2)", value: "nii2" },
    ],
  };

  const [localFilters, setLocalFilters] = useState({
    type: filters?.type || [],
    pathology: filters?.pathology || [],
    dateRange: filters?.dateRange || null,
    sizeRange: filters?.sizeRange || null,
    recordRange: filters?.recordRange || null,
    formats: filters?.formats || [],
  });

  // Синхронизация с пропсами
  useEffect(() => {
    setLocalFilters({
      type: filters?.type || [],
      pathology: filters?.pathology || [],
      dateRange: filters?.dateRange || null,
      sizeRange: filters?.sizeRange || null,
      recordRange: filters?.recordRange || null,
      formats: filters?.formats || [],
    });
  }, [filters]);

  const clearFilters = () => {
    const emptyFilters = {
      type: [],
      pathology: [],
      dateRange: null,
      sizeRange: null,
      recordRange: null,
      formats: [],
    };
    setLocalFilters(emptyFilters);
    setFilters(emptyFilters);
  };

  const updateFilter = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    setFilters(newFilters);
  };

  return (
    <Card
      title="Фильтры"
      extra={
        <a style={{ cursor: "pointer" }} onClick={clearFilters}>
          Очистить
        </a>
      }
      bodyStyle={{ maxHeight: 600, overflowY: "auto" }}
    >
      <Collapse bordered={false} defaultActiveKey={[]}>
        <Panel header="Тип данных" key="1">
          <Checkbox.Group
            style={{ display: "flex", flexDirection: "column" }}
            value={localFilters.type}
            onChange={(values) => updateFilter("type", values)}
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
            value={localFilters.pathology}
            onChange={(values) => updateFilter("pathology", values)}
          >
            {allFilters.pathology.map((f) => (
              <Checkbox key={f.value} value={f.value}>
                {f.label}
              </Checkbox>
            ))}
          </Checkbox.Group>
        </Panel>

        <Panel header="Формат данных" key="3">
          <Checkbox.Group
            style={{ display: "flex", flexDirection: "column", gap: 8 }}
            value={localFilters.formats}
            onChange={(values) => updateFilter("formats", values)}
          >
            {allFilters.formats.map((f) => (
              <Checkbox key={f.value} value={f.value} style={{ fontSize: 12 }}>
                {f.label}
              </Checkbox>
            ))}
          </Checkbox.Group>
        </Panel>

        <Panel header="Дата создания" key="4">
          <Radio.Group
            value={localFilters.dateRange || undefined}
            onChange={(e) => updateFilter("dateRange", e.target.value)}
            style={{ display: "flex", flexDirection: "column" }}
          >
            {allFilters.dateRange.map((f) => (
              <Radio key={f.value} value={f.value}>
                {f.label}
              </Radio>
            ))}
          </Radio.Group>
        </Panel>

        <Panel header="Размер датасета" key="5">
          <Radio.Group
            value={localFilters.sizeRange || undefined}
            onChange={(e) => updateFilter("sizeRange", e.target.value)}
            style={{ display: "flex", flexDirection: "column" }}
          >
            {allFilters.sizeRange.map((f) => (
              <Radio key={f.value} value={f.value}>
                {f.label}
              </Radio>
            ))}
          </Radio.Group>
        </Panel>

        <Panel header="Количество записей" key="6">
          <Radio.Group
            value={localFilters.recordRange || undefined}
            onChange={(e) => updateFilter("recordRange", e.target.value)}
            style={{ display: "flex", flexDirection: "column" }}
          >
            {allFilters.recordRange.map((f) => (
              <Radio key={f.value} value={f.value}>
                {f.label}
              </Radio>
            ))}
          </Radio.Group>
        </Panel>
      </Collapse>
    </Card>
  );
}
