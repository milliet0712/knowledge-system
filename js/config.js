// 全局开关。
//
// allowEdit = false：站点为只读。访客可以浏览、搜索、看关系图、收藏条目，
//                    但不能新建 / 编辑 / 删除条目和关系，也不能导入或恢复数据。
// allowEdit = true ：恢复成可编辑（改代码时的本地开发状态）。
//
// 想重新开放编辑：把 allowEdit 改成 true，重新跑一次发布脚本即可（链接不变）。
export const CONFIG = {
  allowEdit: false,
};
