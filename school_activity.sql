/*
 Navicat Premium Dump SQL

 Source Server         : localhost
 Source Server Type    : MySQL
 Source Server Version : 50724 (5.7.24)
 Source Host           : localhost:3306
 Source Schema         : school_activity

 Target Server Type    : MySQL
 Target Server Version : 50724 (5.7.24)
 File Encoding         : 65001

 Date: 19/10/2025 20:06:57
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for activity
-- ----------------------------
DROP TABLE IF EXISTS `activity`;
CREATE TABLE `activity`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '活动名称',
  `time` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '活动时间',
  `address` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '活动地点',
  `object` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '活动对象',
  `introduce` text CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '活动简介',
  `details` text CHARACTER SET utf8 COLLATE utf8_general_ci NULL COMMENT '活动详情',
  `picture` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '活动封面图',
  `organizer` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '举办方',
  `club_id` int(11) NULL DEFAULT NULL COMMENT '部门id',
  `user_id` int(11) NULL DEFAULT NULL COMMENT '用户id',
  `deadline` date NOT NULL COMMENT '报名截止时间',
  `number` int(11) NOT NULL COMMENT '报名限制人数',
  `point` int(11) NULL DEFAULT NULL COMMENT '加多少分',
  `information` text CHARACTER SET utf8 COLLATE utf8_general_ci NULL COMMENT '报名所需要的信息',
  `c_status` int(11) NOT NULL DEFAULT 1 COMMENT '主席管理员审核状态 1 审核中 2 通过 3拒绝',
  `c_reason` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL COMMENT '主席管理员 拒绝原因',
  `s_status` int(11) NOT NULL DEFAULT 1 COMMENT '系统管理员审核状态 1 审核中 2 通过 3拒绝',
  `s_reason` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL COMMENT '系统管理员 拒绝原因',
  `num` int(11) NOT NULL DEFAULT 0 COMMENT '浏览量',
  `created` datetime NOT NULL COMMENT '添加时间',
  `updated` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 6 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of activity
-- ----------------------------
INSERT INTO `activity` VALUES (1, '乒乓球单打比赛', '2025-10-02 16:00', '南山运动场', '全校师生', '一起打乒乓球hhh', '<p>哈哈哈哈</p>', '/public/images/17175711698868796.webp', '乒乓球社团', 1, NULL, '2025-10-29', 123, NULL, '[{\"title\":\"姓名\",\"type\":1},{\"title\":\"教师资格证图片\",\"type\":2}]', 2, NULL, 2, NULL, 110, '2024-06-05 15:06:00', '2025-10-18 14:51:52');
INSERT INTO `activity` VALUES (2, '篮球比赛', '2025-10-19 17:57', '南山运动场', '全校师生', '一起打篮球', '<p><span style=\"color: rgb(96, 98, 102); background-color: rgba(245, 247, 250, 0.686); font-size: 14px;\">一起打篮球</span></p>', '/public/images/17263003015629741.jpg', '篮球社团', 4, NULL, '2025-10-29', 200, NULL, '', 2, NULL, 2, NULL, 60, '2024-09-14 15:51:53', '2025-10-19 17:03:14');
INSERT INTO `activity` VALUES (3, '123', '2025-10-30 00:00', '123', '123', '123', '<p>123</p>', '/public/images/17607895513825840.png', 'ces', 1, 3, '2025-10-24', 123, NULL, '', 1, '', 1, '', 0, '2025-10-18 20:12:35', '2025-10-19 16:14:21');

-- ----------------------------
-- Table structure for activity_comment
-- ----------------------------
DROP TABLE IF EXISTS `activity_comment`;
CREATE TABLE `activity_comment`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL COMMENT '用户id',
  `post_id` int(11) NULL DEFAULT NULL COMMENT '帖子id',
  `content` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '评论内容',
  `p_id` int(11) NULL DEFAULT NULL COMMENT '父级评论id',
  `t_user_id` int(11) NULL DEFAULT NULL COMMENT '回复对象用户id',
  `created` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 4 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of activity_comment
-- ----------------------------
INSERT INTO `activity_comment` VALUES (1, 1, 1, '不错', NULL, NULL, '2025-10-18 17:12:38');
INSERT INTO `activity_comment` VALUES (3, 1, NULL, '哈哈', 1, 1, '2025-10-18 17:20:44');

-- ----------------------------
-- Table structure for admin
-- ----------------------------
DROP TABLE IF EXISTS `admin`;
CREATE TABLE `admin`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '用户名',
  `password` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '密码',
  `created` datetime NOT NULL COMMENT '添加时间',
  `updated` datetime NULL DEFAULT NULL COMMENT '修改时间',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 2 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of admin
-- ----------------------------
INSERT INTO `admin` VALUES (1, 'admin', '$2b$10$qD1IKuUwhFNfLvM1ijZ85.aXlV2l.Q/qMBtwAgi1Wx7Xgk6mCQkKO', '2024-06-04 15:56:38', NULL);

-- ----------------------------
-- Table structure for announcement
-- ----------------------------
DROP TABLE IF EXISTS `announcement`;
CREATE TABLE `announcement`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '公告标题',
  `details` text CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '公告详情',
  `created` datetime NOT NULL COMMENT '添加时间',
  `updated` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 2 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of announcement
-- ----------------------------
INSERT INTO `announcement` VALUES (1, '关于社团招新的公告', '<p style=\"text-align: left;\">各学生社团：</p><p style=\"text-indent: 2em; text-align: start;\">为进一步加强和改进学生社团建设，切实发挥学生社团育人功能，丰富校园文化生活、拓展专业知识、砥砺思想情操、提高综合素养，确保学生社团工作的连续性和学校各社团活动的正常开展，经研究决定，2024年3月河南理工大学已注册的校级社团（不含预成立社团），将面向全校学生开展社团招新活动。相关事宜通知如下：</p><p style=\"text-indent: 2em; text-align: start;\">一、招新主题</p><p style=\"text-indent: 2em; text-align: start;\">聚青春英才，展社团风采</p><p style=\"text-indent: 2em; text-align: start;\">二、招新时间</p><p style=\"text-indent: 2em; text-align: start;\">2024年3月16日-17日</p><p style=\"text-indent: 2em; text-align: start;\">三、招新对象</p><p style=\"text-indent: 2em; text-align: start;\">河南理工大学全体学生</p><p style=\"text-indent: 2em; text-align: start;\">四、招新地点</p><p style=\"text-indent: 2em; text-align: start;\">河南理工大学南校区春秋大道两侧、北校区第一实验楼前</p><p style=\"text-indent: 2em; text-align: start;\">五、举办单位</p><p style=\"text-indent: 2em; text-align: start;\">指导单位：共青团河南理工大学委员会</p><p style=\"text-indent: 2em; text-align: start;\">主办单位：河南理工大学学生社团联合会</p><p style=\"text-indent: 2em; text-align: start;\">协办单位：各校级正式注册学生社团</p><p style=\"text-indent: 2em; text-align: start;\">六、相关要求</p><p style=\"text-indent: 2em; text-align: start;\">（一）社团招新前期筹备工作及要求</p><p style=\"text-indent: 2em; text-align: start;\">1．各学生社团在招新前可参考各社团拟招新人数表，拟好招新人数交至社团考核部；编写招新策划书，明确相关人员职责，在规定时间内将相关纸质及电子材料交至社联发展规划中心审核备案；</p><p style=\"text-indent: 2em; text-align: start;\">2．招新前各社团应将宣传所需材料交至社联宣传部处审核，由社联财务部进行相关招新材料的制作(所需宣传材料：海报、横幅、宣传页应提前交至社联，活动开始后将不再进行宣传材料的制作和打印)；</p><p style=\"text-indent: 2em; text-align: start;\">3．各社团积极筹备本社团招新事宜，制作社团概览、宣传海报，通过社团官方微信、QQ主动宣传本社团；</p><p style=\"text-indent: 2em; text-align: start;\">4．在社联的统一部署和调配下，及时进行招新现场所需帐篷桌椅的申请、领取、摆放及归还工作；并根据社团招新场地区域分布图（各社团随机抽签），各学生社团及时安排部署完成本社团招新场地的布置工作； 5. 南校区社团招新帐篷搭建在明德楼前春秋大道两侧以及学苑餐厅东门前小广场，北校区主要在第一实验楼前。帐篷搭建时帐篷之间保持好距离。由社联社团权益及风险管理部统筹安排好各社团招新场地。</p><p style=\"text-indent: 2em; text-align: start;\">（二）社团招新当天工作及要求</p><p style=\"text-indent: 2em; text-align: start;\">1．此次社团招新活动是各社团向全校师生展示本社团文化底蕴和吸纳人才的重要机会，各社团需珍惜此次机会，有序按计划进行招新活动；</p><p style=\"text-indent: 2em; text-align: start;\">2．以社团的文化内涵、特色为主题，采用表演、微电影或短视频等形式展示本社团已取得的成果，积极宣传介绍本社团，提升社团的知名度，让更多学生有机会了解到本社团的优势、存在目的及意义。</p><p style=\"text-indent: 2em; text-align: start;\">（三）社团招新后期工作及要求</p><p style=\"text-indent: 2em; text-align: start;\">1．各学生社团将招新工作总结交至社联办公室；</p><p style=\"text-indent: 2em; text-align: start;\">2．各学生社团将招新后的全体成员信息表交至社联考核部。</p><p style=\"text-indent: 2em; text-align: start;\">七、注意事项</p><p style=\"text-indent: 2em; text-align: start;\">1．各学生社团业务指导单位要高度重视此次招新工作，加强对所属社团的指导和支持；各学生社团的招新工作要在校团委和学生社团联合会的统一部署下，在保卫处的协助下，在规定时间、规定场所内，服从安排，安全有序开展。《社团招新风险告知书》请于3月15日前，纸质版交至社联社团权益及风险管理部。</p><p style=\"text-indent: 2em; text-align: start;\">2．各学生社团招新工作须按照“公平、公正、统一”的原则进行，招新海报或材料应清楚明确，招聘会员应说明会员权利与义务，严禁招聘宣传海报或材料含糊不清、内容与实际情况不符。</p><p style=\"text-indent: 2em; text-align: start;\">3．凡申请加入社团的学生，在各社团报名点咨询、登记、提交报名申请，经社团初审、面试、完成注册登记程序后方可正式成为社团成员，每名学生最多可以参加2个学生社团。</p><p style=\"text-indent: 2em; text-align: start;\">八、未尽事宜，另行通知。</p><p style=\"text-align: right;\">校团委</p><p style=\"text-align: right;\">校社团联合会</p><p style=\"text-align: right;\">2024年3月11日</p><p style=\"text-indent: 2em;\"><br></p>', '2024-06-12 11:02:27', '2024-06-12 11:27:34');

-- ----------------------------
-- Table structure for apply
-- ----------------------------
DROP TABLE IF EXISTS `apply`;
CREATE TABLE `apply`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL COMMENT '用户id',
  `activity_id` int(11) NOT NULL COMMENT '活动id',
  `club_id` int(11) NULL DEFAULT NULL COMMENT '部门id',
  `status` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL DEFAULT '1' COMMENT '状态1 审核中 2 通过 3 拒绝',
  `reason` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL COMMENT '拒绝原因',
  `join` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL COMMENT '是否已参加  1进行中  2 是 3 否 （参加后获得积分）',
  `information` text CHARACTER SET utf8 COLLATE utf8_general_ci NULL COMMENT '报名信息',
  `created` datetime NOT NULL COMMENT '添加时间',
  `updated` datetime NULL DEFAULT NULL COMMENT '修改时间',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 5 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of apply
-- ----------------------------
INSERT INTO `apply` VALUES (1, 3, 2, NULL, '2', NULL, NULL, '[]', '2025-10-19 16:15:01', '2025-10-19 16:17:08');
INSERT INTO `apply` VALUES (4, 1, 2, NULL, '1', NULL, NULL, '[]', '2025-10-19 17:02:43', NULL);

-- ----------------------------
-- Table structure for browsing_history
-- ----------------------------
DROP TABLE IF EXISTS `browsing_history`;
CREATE TABLE `browsing_history`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL COMMENT '用户id',
  `activity_id` int(11) NOT NULL COMMENT '活动id',
  `created` datetime NOT NULL COMMENT '添加时间',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 5 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of browsing_history
-- ----------------------------
INSERT INTO `browsing_history` VALUES (1, 1, 1, '2025-10-19 14:56:42');
INSERT INTO `browsing_history` VALUES (2, 3, 1, '2025-10-19 16:10:56');
INSERT INTO `browsing_history` VALUES (3, 3, 2, '2025-10-19 16:15:00');
INSERT INTO `browsing_history` VALUES (4, 1, 2, '2025-10-19 16:37:16');

-- ----------------------------
-- Table structure for carousel
-- ----------------------------
DROP TABLE IF EXISTS `carousel`;
CREATE TABLE `carousel`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `picture` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '轮播图图片',
  `remark` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL COMMENT '备注',
  `created` datetime NOT NULL,
  `updated` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 9 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of carousel
-- ----------------------------
INSERT INTO `carousel` VALUES (6, '/public/images/17181056563395525.png', '', '2024-06-05 11:42:31', '2024-06-11 19:34:17');
INSERT INTO `carousel` VALUES (7, '/public/images/17181056614347160.png', '', '2024-06-11 19:34:23', NULL);
INSERT INTO `carousel` VALUES (8, '/public/images/17181056673223710.png', '', '2024-06-11 19:34:28', NULL);

-- ----------------------------
-- Table structure for chat_history
-- ----------------------------
DROP TABLE IF EXISTS `chat_history`;
CREATE TABLE `chat_history`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `sender_id` int(11) NOT NULL COMMENT '发送用户id',
  `receiver_id` int(11) NOT NULL COMMENT '接收用户id',
  `content` text CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '内容',
  `send_time` datetime NOT NULL COMMENT '发送时间',
  `created` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 4 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of chat_history
-- ----------------------------
INSERT INTO `chat_history` VALUES (1, 1, 3, '你好', '2025-10-17 15:50:20', '2025-10-17 15:50:15');
INSERT INTO `chat_history` VALUES (2, 3, 1, '哈喽', '2025-10-19 16:01:47', '2025-10-19 16:01:41');
INSERT INTO `chat_history` VALUES (3, 1, 3, '123123', '2025-10-19 16:01:52', '2025-10-19 16:01:52');

-- ----------------------------
-- Table structure for chat_list
-- ----------------------------
DROP TABLE IF EXISTS `chat_list`;
CREATE TABLE `chat_list`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_a` int(11) NOT NULL COMMENT '用户ida',
  `user_b` int(11) NOT NULL COMMENT '用户idb',
  `last_content` text CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '最后一条消息内容',
  `last_send_time` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '最后一条消息发送时间',
  `created` datetime NULL DEFAULT NULL,
  `updated` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 2 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of chat_list
-- ----------------------------
INSERT INTO `chat_list` VALUES (1, 1, 3, '123123', '2025-10-19 16:01:52', '2025-10-17 15:50:15', '2025-10-19 16:01:52');

-- ----------------------------
-- Table structure for club
-- ----------------------------
DROP TABLE IF EXISTS `club`;
CREATE TABLE `club`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '部门名称',
  `introduce` text CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '部门介绍',
  `picture` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '部门logo',
  `c_user_id` int(11) NULL DEFAULT NULL COMMENT '主席管理员 对应的用户id',
  `g_user_id` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL COMMENT '普通管理员 对应的用户id',
  `college_category_id` int(11) NOT NULL COMMENT '所属学院 对应的学院id',
  `created` datetime NULL DEFAULT NULL COMMENT '添加时间',
  `updated` datetime NULL DEFAULT NULL COMMENT '修改时间',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 5 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of club
-- ----------------------------
INSERT INTO `club` VALUES (1, '乒乓球社团', '<p style=\"text-indent: 2em; text-align: left;\">乒乓球社团简介</p><p style=\"text-align: center;\"><br></p><p style=\"text-indent: 2em; text-align: left;\">社团成立于2014年。无论你是不会握拍的初学者，还是学过几年的高手，或是零基础的热爱者，都可以来参加训练，乒协的大门随时为你们敞开！</p><p style=\"text-indent: 2em; text-align: left;\">社团指导老师是白金老师，曾在河北省教工杯比赛中代表师大参加团体比赛，最终夺冠！多次参加各种比赛并且多次获奖。</p><p style=\"text-indent: 2em; text-align: left;\">社团主要的训练场地位于地下活动中心，在市内高校中也是二级高等设施，学校免费向同学们开放。</p><p style=\"text-indent: 2em; text-align: left;\">社团社团内每年在学院内组织泰尼斯杯乒乓球比赛，在校内选拔组成男子团体和女子团体比赛（也有单打）。每个人都有机会参加。还会受邀代表民院参加省内各高校乒乓球比赛，如高校杯、汇华杯等许多赛事，与各个学校的高手切磋球技，重要的是能认识很多其他学校的球友！</p><p style=\"text-align: start;\"><br></p><p style=\"text-indent: 2em; text-align: left;\">如果你对乒乓球感兴趣，如果你想进一步提高自己，如果你想有足够的实力参加比赛，那就多去地下活动中心练习吧！</p><p style=\"text-indent: 2em; text-align: left;\">除了这些，地下活动中心还会有好多爱好乒乓球的学姐学长们可以和我们相互切磋，还可以打交流赛，会很有趣哦！乒乓球协会等你来加入！</p><p style=\"text-align: left;\"><img src=\"/public/images/17180977928578901.png\" alt=\"\" data-href=\"\" style=\"\"></p>', '/public/images/17174926861503644.webp', 1, '3', 1, '2024-06-04 17:18:06', '2025-10-14 16:23:21');
INSERT INTO `club` VALUES (4, '篮球社团', '<p>哈哈哈</p>', '/public/images/17175697241113894.jpg', 4, NULL, 2, '2024-06-05 14:42:05', '2025-10-18 21:22:00');

-- ----------------------------
-- Table structure for college_category
-- ----------------------------
DROP TABLE IF EXISTS `college_category`;
CREATE TABLE `college_category`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '学院名称',
  `created` datetime NOT NULL COMMENT '添加时间',
  `updated` datetime NULL DEFAULT NULL COMMENT '修改时间',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 4 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of college_category
-- ----------------------------
INSERT INTO `college_category` VALUES (1, '计算机学院', '2024-06-04 16:48:23', '2024-06-04 16:48:31');
INSERT INTO `college_category` VALUES (2, '美术学院', '2024-06-05 14:38:40', NULL);
INSERT INTO `college_category` VALUES (3, 'test', '2024-09-14 15:10:50', NULL);

-- ----------------------------
-- Table structure for feedback
-- ----------------------------
DROP TABLE IF EXISTS `feedback`;
CREATE TABLE `feedback`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL COMMENT '用户id',
  `content` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '反馈内容',
  `reply` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL COMMENT '回复内容',
  `created` datetime NOT NULL COMMENT '添加时间',
  `updated` datetime NULL DEFAULT NULL COMMENT '修改时间',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 4 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of feedback
-- ----------------------------
INSERT INTO `feedback` VALUES (1, 1, '做的不错', '谢谢', '2024-06-05 16:04:52', '2024-06-05 16:20:05');
INSERT INTO `feedback` VALUES (2, 1, 'hhh', NULL, '2024-06-11 16:09:20', NULL);
INSERT INTO `feedback` VALUES (3, 4, '不错啊', NULL, '2024-09-14 17:04:50', NULL);

-- ----------------------------
-- Table structure for news
-- ----------------------------
DROP TABLE IF EXISTS `news`;
CREATE TABLE `news`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `club_id` int(11) NULL DEFAULT NULL COMMENT '社团id',
  `name` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '动态标题',
  `details` text CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '动态详情',
  `picture` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '新闻封面',
  `created` datetime NOT NULL COMMENT '添加时间',
  `updated` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 3 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of news
-- ----------------------------
INSERT INTO `news` VALUES (2, 1, '乘风逐浪，一起来解锁属于大学生社团的动态拼图吧！', '<p style=\"text-indent: 2em; text-align: start;\">秋辉满大地，热爱永不熄。9月17日，温州大学金秋社团文化节暨青年能量加油站迎新专场活动在学校大学生活动中心成功举办。活动现场分为互动和舞台两大分区，火热的激情鼓动着在场的每一位同学。</p><p style=\"text-align: center;\"><img src=\"https://www.wzu.edu.cn/__local/7/4C/A9/08644CED563FBCD51E39D2DF9C7_4EDC7DD8_1AA34.png\" alt=\"\" data-href=\"\" style=\"width: 50%;\"></p><p style=\"text-indent: 2em; text-align: start;\">百“团”齐聚，乘风破浪</p><p style=\"text-indent: 2em; text-align: start;\">“水上运动社的学长现场展示划桨板的样子太帅了，一下子让我有亚运会那感觉了！”“哇，原来我点钞这么厉害！数出74张就用了49秒，看来我潜力嘎嘎的”“真没想到在这里过了一把辩论瘾”当天下午，很多学生社团的互动摊位前都排起了长队，学长学姐设计了许多别出心裁的活动，以期让同学们尽情体验属于本社团特有的文化，很多社团指导老师也热情地来到现场为社团“代言”打Call。</p><p style=\"text-align: center;\"><img src=\"https://www.wzu.edu.cn/__local/E/48/73/219DED2866916C00E0278965A14_C228FFFE_162AC.png\" alt=\"\" data-href=\"\" style=\"width: 50%;\"></p><p style=\"text-indent: 2em; text-align: start;\">舞台区内，吉他协会、国标舞社等10余个学生社团带来的节目为现场的同学传递着青春的活力与能量，而由温州大学红楼戏曲社、朗诵协会等学生社团带来的《打金枝》《红色的括苍山》等节目，则是让同学们沉浸式感受到中华优秀传统文化魅力及浙南浓厚的红色文化基因。</p><p style=\"text-indent: 2em; text-align: start;\">当被问及对加入大学社团的想法时，现场的一位新生表示：“我没有什么才艺，但是比较乐于助人，所以就想来参加一些志愿类社团，做出自己的一份贡献”。来自教育学院23级应用心理学（师范）专业的徐一灵则很激动地说，“社团文化节的氛围非常好，在随舞环节听到想跳的歌我想都没想就直接冲上去了，这就是我向往的大学生活呀！”</p><p style=\"text-align: center;\"><img src=\"https://www.wzu.edu.cn/__local/7/BB/81/28497AE294CC4FD970586E9303F_81E8FE13_16136.png\" alt=\"\" data-href=\"\" style=\"width: 50%;\"></p><p style=\"text-indent: 2em; text-align: start;\">“想要自己动手制造一辆方程式赛车吗？想要体验速度与激情吗？那就来加入疾风车队吧！”因为开着团队一起制作的赛车帅气地出现在舞台区而引来众人阵阵尖叫，来自机电工程学院Highwind赛车俱乐部副社长的沈时杭说自己当时的心情别提有多美了，他和队员也趁机好好宣传了一回自己的社团。</p><p style=\"text-indent: 2em; text-align: start;\">据悉，为让同学们尤其是新生在第一时间就感受到丰富多彩的社团文化，也为青年提供更多展示和交流互动的平台，这次的文化节特意将全校的93个学生社团按照文化体育＆思想政治类社团、学术科技＆创新创业类社团、志愿公益＆自律互助类社团相结合的方式安排了梦在不熄、共创未来及薪火相传三个分区，让同学们沉浸式体验到学校艺术思政、科技创新和志愿公益的文化氛围。</p><p style=\"text-align: center;\"><img src=\"https://www.wzu.edu.cn/__local/0/FE/38/C5AC14521E43D1345644151CF04_41319C5A_EAED5.png\" alt=\"\" data-href=\"\" style=\"width: 50%;\"></p><p style=\"text-indent: 2em; text-align: start;\">这里的金融知识宣教协会“红”了</p><p style=\"text-indent: 2em; text-align: start;\">招新现场有一群身穿红马甲的“显眼包”在来回走动，为同学们答疑解惑。走近一看，原来这些“显眼包”是温州大学金融知识宣教协会的同学。</p><p style=\"text-align: center;\"><img src=\"https://www.wzu.edu.cn/__local/5/20/68/196FD3EDD7EEB7E407C337F009B_B333A6DD_69A29.png\" alt=\"\" data-href=\"\" style=\"width: 50%;\"></p><p style=\"text-indent: 2em; text-align: start;\">“哇，原来我点钞这么厉害！数出74张就用了49秒，看来我潜力嘎嘎的”“大富翁太好玩了，一下子激起了我的胜负欲”……现场人流涌动，同学们深深地被游戏所吸引，体验一番后，纷纷表示想要加入协会学习、了解更多的金融知识。此外，协会还针对前来参加招新活动的特殊对象——大一新生开展了一场“行走的”反诈防骗志愿服务活动。志愿者们穿梭在各个社团招新点，为前来咨询的小萌新普及入学后常见的诈骗套路、指导下载“国家反诈中心APP”、一起打卡拍照等，并鼓励他们把学到的金融知识讲给班级同学室友、亲朋好友听，以点带面，扩大反诈防骗宣传工作的辐射面。</p><p style=\"text-indent: 2em; text-align: start;\">协会负责人讲到，“今天天气虽然比较热，但前来咨询的学弟学妹还是很多的。这也是首次招新，协会立足专业特色精心准备了小游戏，安排了志愿服务活动，尤其是志愿服务活动的开展更是凸显了协会‘金融为民’的初心。后续，我们也将持续推出系列活动，努力把‘初生’的协会办成星级协会”。</p><p style=\"text-align: center;\"><img src=\"https://www.wzu.edu.cn/__local/C/8E/71/80DAC504435C197A858FE811C33_662D9E37_1C026.png\" alt=\"\" data-href=\"\" style=\"width: 50%;\"></p><p style=\"text-indent: 2em; text-align: start;\">据悉，温州大学金融知识宣教协会成立于2023年，是一个立足于学科专业特色，致力于将课堂上的专业知识转化为“看得见、摸得着”的实践知识的专业社团。未来，协会将坚持金融为民的理念，持续为校内师生、校外民众以及儿童“送”去金融知识、金融小课堂等，提升大众的金融知识水平、金融风险防范能力。</p>', '/public/images/17181644099503199.jpg', '2024-06-04 16:33:38', '2025-10-18 21:25:15');

-- ----------------------------
-- Table structure for post
-- ----------------------------
DROP TABLE IF EXISTS `post`;
CREATE TABLE `post`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL COMMENT '用户id',
  `content` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '内容',
  `file` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '文件地址',
  `num` int(11) NOT NULL DEFAULT 0 COMMENT '浏览量',
  `comment_num` int(11) NOT NULL DEFAULT 0 COMMENT '评论量',
  `love` int(11) NOT NULL DEFAULT 0 COMMENT '点赞数',
  `created` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 11 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of post
-- ----------------------------
INSERT INTO `post` VALUES (7, 1, '有朋友一起吗', '/public/images/17181056563395525.png', 78, 1, 3, '2024-06-07 17:51:50');
INSERT INTO `post` VALUES (10, 3, '有人一起组队报名参加这个活动吗', '/public/images/17180998333329746.jpg,/public/images/17180998333316640.jpg,/public/images/17180998333321597.jpg', 38, 1, 2, '2024-06-11 17:57:15');

-- ----------------------------
-- Table structure for post_comment
-- ----------------------------
DROP TABLE IF EXISTS `post_comment`;
CREATE TABLE `post_comment`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL COMMENT '用户id',
  `post_id` int(11) NULL DEFAULT NULL COMMENT '帖子id',
  `content` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '评论内容',
  `p_id` int(11) NULL DEFAULT NULL COMMENT '父级评论id',
  `t_user_id` int(11) NULL DEFAULT NULL COMMENT '回复对象用户id',
  `created` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 11 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of post_comment
-- ----------------------------
INSERT INTO `post_comment` VALUES (2, 1, 7, '举手', NULL, NULL, '2024-06-11 11:03:46');
INSERT INTO `post_comment` VALUES (6, 3, NULL, '一起一起', 2, 1, '2024-06-11 17:56:06');
INSERT INTO `post_comment` VALUES (8, 4, 10, '哈哈哈', NULL, NULL, '2024-09-14 17:01:16');
INSERT INTO `post_comment` VALUES (10, 4, NULL, '来来来', 2, 3, '2024-09-14 17:05:07');

-- ----------------------------
-- Table structure for user
-- ----------------------------
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user`  (
  `id` int(11) NOT NULL AUTO_INCREMENT COMMENT '用户id',
  `username` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '用户名',
  `password` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '密码',
  `name` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '姓名',
  `gender` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '性别',
  `age` int(11) NOT NULL COMMENT '年龄',
  `mobile` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '电话',
  `picture` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '头像',
  `nickname` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '昵称',
  `love_post` text CHARACTER SET utf8 COLLATE utf8_general_ci NULL,
  `openid` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `is_recommend` int(11) NULL DEFAULT 1 COMMENT '首页是否推荐活动 1 是2 否',
  `created` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '添加时间',
  `updated` datetime NULL DEFAULT NULL COMMENT '更新时间',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 5 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of user
-- ----------------------------
INSERT INTO `user` VALUES (1, '001', '$2b$10$OcjM4c.xPpM0U35sWMJVu.jhW1qQDUblSi0LAVB7d2FLUoRYmTfOm', '陈大力', '男', 1123, '001', '/public/images/17174891572361886.png', '邋遢大王', '[8,7]', 'obudc1xfqCvlGijDLeacPSpEycco', 1, '2024-05-20 15:39:13', '2025-10-19 17:02:45');
INSERT INTO `user` VALUES (3, '002', '$2b$10$s2sSgdFsZjxU36/sPWYM8ulIxCmzUFuLHmcv3z3bq9Lpe.JIj1yzO', '张三', '男', 21, '10086', '/public/images/17182612927484602.webp', '笨蛋', '[7,10]', 'obudc1xfqCvlGijDLeacPSpEycco', 1, '2024-05-21 16:18:49', '2025-10-19 16:00:30');
INSERT INTO `user` VALUES (4, '003', '$2b$10$qD1IKuUwhFNfLvM1ijZ85.aXlV2l.Q/qMBtwAgi1Wx7Xgk6mCQkKO', '王五', '女', 23, '10086', '/public/images/17174891743963812.png', 'pet', '[10,7]', 'obudc1xfqCvlGijDLeacPSpEycco', 1, '2024-05-30 13:41:19', '2024-09-14 17:05:39');

SET FOREIGN_KEY_CHECKS = 1;
