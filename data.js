/* 
   班主任操作指南：
   1. 在下方 lists 中录入学生、寝室、值日组名单（只需录入一次）。
   2. 在 logs 中添加每一条加扣分记录。
   3. 网页会自动计算总分并排序。
*/

// === 基础名单 ===
const lists = {
    // 学生名单 (为了演示，我先写几个，你可以把全班贴进来)
    students: ["张三", "李四", "王五", "赵六", "孙七", "周八"], 
    
    // 寝室名单 (8个)
    dorms: ["101室", "102室", "103室", "104室", "201室", "202室", "203室", "204室"],
    
    // 值日组 (6组)
    cleaningGroups: [
        { name: "第一组", members: "张三, 李四" },
        { name: "第二组", members: "王五, 赵六" },
        { name: "第三组", members: "孙七, 周八" },
        { name: "第四组", members: "A同学, B同学" },
        { name: "第五组", members: "C同学, D同学" },
        { name: "第六组", members: "E同学, F同学" }
    ]
};

// === 登记记录 (每周在这里添加新行) ===
// type: 1=学科, 2=纪律, 3=寝室, 4=卫生
// score: 负数代表扣分，正数代表加分
const logs = [
    // 示例数据：
    { target: "张三", type: "学科", score: -2, reason: "数学作业未交" },
    { target: "李四", type: "纪律", score: -1, reason: "上课讲话" },
    { target: "张三", type: "纪律", score: -3, reason: "迟到" },
    { target: "王五", type: "学科", score: 5, reason: "物理竞赛获奖" },
    
    // 寝室扣分示例
    { target: "101室", type: "寝室", score: -2, reason: "地面不整洁" },
    { target: "203室", type: "寝室", score: -5, reason: "熄灯后喧哗" },

    // 卫生扣分示例
    { target: "第一组", type: "卫生", score: -1, reason: "黑板没擦" }
];