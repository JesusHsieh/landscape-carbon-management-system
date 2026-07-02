import type { MaterialFactor } from '../../types';

/**
 * 材料碳係數預設值
 * 數值刻意留空 (value: '') — 請自環境部產品碳足跡資訊網 (cfp.moenv.gov.tw)
 * 或對應 PCR / 廠商 EPD 查詢後手動填入，避免使用未經查證的示範值。
 */
export const defaultMaterials: MaterialFactor[] = [
  { name: '電力排碳係數', value: '', unit: 'kgCO2e/kWh', source: '待查：能源署 / 環境部', grade: 'Demo' },
  { name: '混凝土 C210', value: '', unit: 'kgCO2e/m³', source: '待查：環境部 CFP / 廠商 EPD', grade: 'Demo' },
  { name: '花崗石鋪面', value: '', unit: 'kgCO2e/m³', source: '待查：環境部 CFP / PCR', grade: 'Demo' },
  { name: '透水磚（再生骨材）', value: '', unit: 'kgCO2e/m³', source: '待查：環境部 CFP / 廠商 EPD', grade: 'Demo' },
  { name: '防腐松木', value: '', unit: 'kgCO2e/m³', source: '待查：環境部 CFP / 文獻', grade: 'Demo' },
  { name: '施工機具耗能', value: '', unit: 'kgCO2e/hr', source: '待查：環境部碳足跡排放係數', grade: 'Demo' },
];
