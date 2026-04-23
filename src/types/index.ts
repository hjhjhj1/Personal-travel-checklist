export interface TravelItem {
  id: string
  name: string
  category: string
  isPacked: boolean
  isCustom: boolean
}

export interface TravelTemplate {
  id: string
  name: string
  icon: string
  description: string
  isCustom: boolean
  items: TravelItem[]
}

export interface TravelChecklist {
  id: string
  templateId: string
  templateName: string
  items: TravelItem[]
  createdAt: string
  updatedAt: string
}
