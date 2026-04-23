import type { TravelTemplate } from '../types'

const generateId = () => Math.random().toString(36).substring(2, 9)

const createItem = (name: string, category: string): TravelItem => ({
  id: generateId(),
  name,
  category,
  isPacked: false,
  isCustom: false
})

export const defaultTemplates: TravelTemplate[] = [
  {
    id: 'business-trip',
    name: '出差',
    icon: '💼',
    description: '商务出差必备物品',
    isCustom: false,
    items: [
      createItem('身份证', '证件'),
      createItem('名片', '证件'),
      createItem('笔记本电脑', '电子设备'),
      createItem('充电器', '电子设备'),
      createItem('手机', '电子设备'),
      createItem('商务装', '服装'),
      createItem('衬衫', '服装'),
      createItem('领带', '服装'),
      createItem('皮鞋', '服装'),
      createItem('洗漱用品', '生活用品'),
      createItem('剃须刀', '生活用品'),
      createItem('笔记本', '办公用品'),
      createItem('笔', '办公用品'),
      createItem('项目资料', '办公用品')
    ]
  },
  {
    id: 'beach',
    name: '海边',
    icon: '🏖️',
    description: '海边度假必备物品',
    isCustom: false,
    items: [
      createItem('身份证', '证件'),
      createItem('泳衣', '服装'),
      createItem('泳裤', '服装'),
      createItem('沙滩裤', '服装'),
      createItem('拖鞋', '服装'),
      createItem('遮阳帽', '防晒用品'),
      createItem('太阳镜', '防晒用品'),
      createItem('防晒霜', '防晒用品'),
      createItem('晒后修复', '防晒用品'),
      createItem('浴巾', '生活用品'),
      createItem('防水袋', '生活用品'),
      createItem('手机防水套', '电子设备'),
      createItem('充电宝', '电子设备'),
      createItem('相机', '电子设备')
    ]
  },
  {
    id: 'hiking',
    name: '爬山',
    icon: '⛰️',
    description: '登山徒步必备物品',
    isCustom: false,
    items: [
      createItem('身份证', '证件'),
      createItem('登山鞋', '服装'),
      createItem('速干衣', '服装'),
      createItem('登山杖', '装备'),
      createItem('背包', '装备'),
      createItem('头灯', '装备'),
      createItem('水壶', '装备'),
      createItem('运动饮料', '食品'),
      createItem('能量棒', '食品'),
      createItem('急救包', '用品'),
      createItem('创可贴', '用品'),
      createItem('防晒用品', '用品'),
      createItem('帽子', '服装'),
      createItem('手套', '服装')
    ]
  },
  {
    id: 'winter',
    name: '冬季',
    icon: '❄️',
    description: '冬季旅行必备物品',
    isCustom: false,
    items: [
      createItem('身份证', '证件'),
      createItem('羽绒服', '服装'),
      createItem('毛衣', '服装'),
      createItem('秋裤', '服装'),
      createItem('围巾', '配饰'),
      createItem('帽子', '配饰'),
      createItem('手套', '配饰'),
      createItem('保暖内衣', '服装'),
      createItem('雪地靴', '服装'),
      createItem('暖宝宝', '用品'),
      createItem('保温杯', '用品'),
      createItem('感冒药', '药品'),
      createItem('护肤品', '用品'),
      createItem('唇膏', '用品')
    ]
  },
  {
    id: 'summer',
    name: '夏季',
    icon: '☀️',
    description: '夏季旅行必备物品',
    isCustom: false,
    items: [
      createItem('身份证', '证件'),
      createItem('T恤', '服装'),
      createItem('短裤', '服装'),
      createItem('凉鞋', '服装'),
      createItem('遮阳帽', '防晒用品'),
      createItem('太阳镜', '防晒用品'),
      createItem('防晒霜', '防晒用品'),
      createItem('驱蚊水', '用品'),
      createItem('清凉油', '用品'),
      createItem('便携风扇', '用品'),
      createItem('冰袖', '服装'),
      createItem('雨伞', '用品'),
      createItem('藿香正气水', '药品'),
      createItem('充电宝', '电子设备')
    ]
  },
  {
    id: 'camping',
    name: '露营',
    icon: '⛺',
    description: '露营必备物品',
    isCustom: false,
    items: [
      createItem('身份证', '证件'),
      createItem('帐篷', '装备'),
      createItem('睡袋', '装备'),
      createItem('防潮垫', '装备'),
      createItem('登山包', '装备'),
      createItem('头灯', '照明'),
      createItem('手电筒', '照明'),
      createItem('营地灯', '照明'),
      createItem('炉具', '厨具'),
      createItem('餐具', '厨具'),
      createItem('水壶', '厨具'),
      createItem('食物', '食品'),
      createItem('水', '食品'),
      createItem('急救包', '用品'),
      createItem('驱蚊水', '用品'),
      createItem('防蛇药', '用品')
    ]
  },
  {
    id: 'road-trip',
    name: '自驾游',
    icon: '🚗',
    description: '自驾游必备物品',
    isCustom: false,
    items: [
      createItem('身份证', '证件'),
      createItem('驾驶证', '证件'),
      createItem('行驶证', '证件'),
      createItem('车辆保险单', '证件'),
      createItem('导航设备', '电子设备'),
      createItem('手机支架', '电子设备'),
      createItem('车载充电器', '电子设备'),
      createItem('行车记录仪', '电子设备'),
      createItem('备胎', '车辆用品'),
      createItem('千斤顶', '车辆用品'),
      createItem('工具箱', '车辆用品'),
      createItem('拖车绳', '车辆用品'),
      createItem('急救包', '用品'),
      createItem('水', '食品'),
      createItem('零食', '食品'),
      createItem('充电宝', '电子设备')
    ]
  },
  {
    id: 'international',
    name: '国际旅行',
    icon: '✈️',
    description: '国际旅行必备物品',
    isCustom: false,
    items: [
      createItem('护照', '证件'),
      createItem('签证', '证件'),
      createItem('身份证', '证件'),
      createItem('机票', '证件'),
      createItem('酒店预订确认单', '证件'),
      createItem('行程单', '证件'),
      createItem('国际驾照', '证件'),
      createItem('电源适配器', '电子设备'),
      createItem('转换插头', '电子设备'),
      createItem('充电宝', '电子设备'),
      createItem('手机', '电子设备'),
      createItem('信用卡', '财务'),
      createItem('外币现金', '财务'),
      createItem('旅行保险单', '证件'),
      createItem('常用药品', '药品'),
      createItem('翻译软件', '电子设备')
    ]
  },
  {
    id: 'business-meeting',
    name: '商务会议',
    icon: '📊',
    description: '商务会议必备物品',
    isCustom: false,
    items: [
      createItem('身份证', '证件'),
      createItem('名片', '证件'),
      createItem('笔记本电脑', '电子设备'),
      createItem('投影仪遥控器', '电子设备'),
      createItem('激光笔', '电子设备'),
      createItem('商务装', '服装'),
      createItem('衬衫', '服装'),
      createItem('领带', '服装'),
      createItem('皮鞋', '服装'),
      createItem('会议资料', '办公用品'),
      createItem('笔记本', '办公用品'),
      createItem('笔', '办公用品'),
      createItem('U盘', '电子设备'),
      createItem('充电宝', '电子设备'),
      createItem('洗漱用品', '生活用品')
    ]
  },
  {
    id: 'family-trip',
    name: '亲子游',
    icon: '👨‍👩‍👧',
    description: '亲子游必备物品',
    isCustom: false,
    items: [
      createItem('身份证', '证件'),
      createItem('户口本', '证件'),
      createItem('出生证明', '证件'),
      createItem('儿童衣物', '服装'),
      createItem('儿童鞋', '服装'),
      createItem('婴儿车', '装备'),
      createItem('儿童安全座椅', '装备'),
      createItem('尿不湿', '用品'),
      createItem('湿巾', '用品'),
      createItem('儿童餐具', '用品'),
      createItem('奶粉', '食品'),
      createItem('零食', '食品'),
      createItem('常用药品', '药品'),
      createItem('退烧药', '药品'),
      createItem('驱蚊水', '用品'),
      createItem('防晒霜', '用品'),
      createItem('儿童玩具', '娱乐'),
      createItem('绘本', '娱乐')
    ]
  }
]
