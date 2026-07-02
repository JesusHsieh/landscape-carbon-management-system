import type { CarbonFactor } from '../../types';

/**
 * 碳係數預設值
 * 數值刻意留空 (value: '') — 請自環境部產品碳足跡資訊網 (cfp.moenv.gov.tw)
 * 或對應 PCR / 官方來源查詢後手動填入，避免使用未經查證的示範值。
 * 名稱與單位保留作為填寫指引。
 */
export const defaultFactors: CarbonFactor[] = [
  { name: '電力排碳係數', value: '', unit: 'kgCO2e/kWh', source: '待查：能源署電力排碳係數 / 環境部' },
  { name: '混凝土（C210）', value: '', unit: 'kgCO2e/m³', source: '待查：環境部產品碳足跡資訊網 / PCR' },
  { name: '樟樹固碳係數', value: '', unit: 'kgCO2e/株/yr', source: '待查：林業及自然保育署 / 文獻（環境部未涵蓋）' },
  { name: '土壤有機碳變化率', value: '', unit: 'tC/ha/yr', source: '待查：土壤調查 / 文獻（環境部未涵蓋）' },
  { name: '施工機具油耗', value: '', unit: 'kgCO2e/L', source: '待查：環境部碳足跡排放係數' },
];
