export interface CampusNote {
  section: string;
  title: string;
  body: string;
  linkName?: string;
  linkHref?: string;
}

export const campusNotesEn: Record<string, CampusNote> = {
  'freshman-guide': {
    section: 'Getting Started',
    title: 'New Student Checklist',
    body: `A few things to get in order before and just after you arrive:

1. Documents
Bring your admission letter, ID, bank card, and both digital and printed copies of your ID photos.

2. Accounts
Activate your campus account early and check that you can access the academic portal, campus network, and email.

3. Classes
Read your program plan and course registration requirements. Check which courses are required, which are electives, and which have prerequisites.

4. Everyday essentials
Pack basic medicine, a power strip, rain gear, and a few things for storage.

5. The first week
Find your teaching buildings, the library, and a print shop. Save your student advisor's contact details.

I'll keep updating this list. Add anything specific to your own program.`
  },
  'cpp-ta-note': {
    section: 'Notes from a C++ TA',
    title: 'Debugging Online Judge Errors and Hidden Bugs',
    body: `Learning to debug can save you hours on programming problems. Get comfortable with breakpoints, stepping through code, inspecting variables, and reading the call stack. Those tools make a mysterious failure a lot easier to pin down.

0. Compare your setup with the judge's.
Most online judges run GCC or G++ on Linux. You might be using Visual Studio or Dev-C++ on Windows. Differences in platforms, compilers, and flags can explain why a program builds at home and fails on the judge. Check those assumptions first.

1. Compile Error
Look for platform-specific calls such as scanf_s, missing headers such as <cstring> for memset and <algorithm> for sort, and compiler-specific extensions. Start at the reported line and look for undeclared names, missing symbols, or template matching problems.

2. Runtime Error
Common causes include out-of-bounds array access, dereferencing a null or invalid pointer, exhausting the stack through recursion, division by zero, and accessing an empty container. The program can print what looks like a correct result and still crash at the end. A small overwrite may only be caught on function return, when the runtime reports stack smashing or a segmentation fault. Check indices, loop bounds, and pointer validity, then use the call stack to find the crash.

3. Time Limit Exceeded
Check for infinite loops, missing updates, updates in the wrong direction, and break or return conditions the program never reaches. For each loop, ask what makes it stop and check that the variables are actually moving toward that condition.

4. Wrong Answer
Compare the output format character by character, including spaces, line breaks, and ordering. Remove debug output and check for invisible characters such as a null byte. In string problems, pay particular attention to terminators and bounds.

5. Dev-C++ keeps running an old build.
Caching, file timestamps, or an executable that's still running can leave you testing an older build. Close Dev-C++, stop any leftover process in Task Manager, and rebuild.

6. Make your own test cases.
Try negative numbers, positive numbers, zero, and extremes. Check empty input, single elements, all-equal values, and sorted sequences. For text, test casing, spaces, and line breaks. Targeted edge cases are usually faster than guessing at fixes and give you a better chance of passing on your first submission.`
  },
  'oj-helper': {
    section: 'Notes from a C++ TA',
    title: 'OJHelper: Batch Review for the Online Judge',
    linkName: 'GitHub · squarlsking/OJHelper',
    linkHref: 'https://github.com/squarlsking/OJHelper',
    body: `As a C++ TA at Shenzhen University, I spent a lot of time opening submissions in the online judge, marking them as reviewed, and going back to the list. A semester of that is rough on your wrist. I wrote OJHelper, an open-source Tampermonkey userscript, to cut down on the clicks.

What it does
• Marks the pending entries visible on the current page as reviewed in one pass.
• Uses separate delays for scanning, clicking, and waiting for the page to settle.
• Can carry on to the next page automatically. This is enabled by default, with a limit of 50 pages.
• Runs in your browser. The data stays there and goes through no third-party server.

Who it's for
Shenzhen University TAs with review access to the online judge. You'll need Tampermonkey in a browser such as Chrome, Firefox, or Edge.

Installation
1. Install the Tampermonkey extension.
2. Create a new userscript, paste in the full contents of oj-batch-reviewed.user.js from the repository, and save it.
3. Open the review screen in the online judge. The script adds a batch review button.

The repository README has screenshots and details about the demo video.

How to use it
1. Sign in to the university's online judge.
2. Open the problem review screen, at a path such as /admin#/contest/review.
3. Click the batch review button.
4. The script opens each pending item, marks it as reviewed, and returns to the list. After the last item on the page, it advances if automatic paging is enabled.

Settings and defaults
• scanDelayMs = 500, the interval between scans.
• clickDelayMs = 650, the pause between clicks.
• settleDelayMs = 900, the time to wait for the page to settle.
• maxClicks = 200, the maximum number of clicks per run.
• autoNextPage = true, whether to advance to the next page.
• maxAutoPages = 50, the maximum number of pages to advance through automatically.

If the page loads slowly, increase the delays to reduce skipped or misdirected clicks.

Network and review notes
• The default @match rule is for the university's online judge. If the domain or network changes, follow the README and keep internal addresses private.
• Run batches outside peak hours to reduce the load on the server.
• You still need to exercise your own judgment when reviewing code and grades.

My debugging note is about what students can do when a submission fails. This one is about making routine review less tedious for TAs. Issues and pull requests are welcome. The project is MIT-licensed, so future TAs can adapt it as needed.`
  }
};

export const campusNotesZh: Record<string, CampusNote> = {
  'freshman-guide': {
    section: '新生入学指南',
    title: '新生入学清单',
    body: `给学弟学妹的入学清单建议：\n\n1. 证件与资料\n- 录取通知书、身份证、银行卡、证件照电子版与纸质版。\n\n2. 账号与系统\n- 提前激活校园账号，确认教务系统、校园网、邮箱可用。\n\n3. 课程准备\n- 提前查看培养方案与选课要求，区分必修/选修/先修课。\n\n4. 生活物品\n- 常用药品、排插、雨具、收纳用品优先准备。\n\n5. 开学第一周\n- 先熟悉教学楼、图书馆、打印店和辅导员联系方式。\n\n这份清单会持续更新，你也可以按自己的专业方向二次补充。`
  },
  'cpp-ta-note': {
    section: 'CPP 助教经验',
    title: 'OJ 常见报错与隐藏 Bug 排查指南（长期更新）',
    body: `做题时最省时间的能力不是“会写”，而是“会查错”。建议尽早熟悉 IDE 的 Debug 功能（断点、单步、查看变量、调用栈），把“玄学错误”变成可定位的问题。\n\n0. 先确认环境差异：本地 != OJ\n 多数 OJ 是 Linux + GCC/G++，而本地常见是 Windows + VS/Dev-C++。\n 平台、编译器、编译选项不同，会导致“本地可过、OJ 报错”。\n 先默认环境更严格，不要先怀疑 OJ。\n\n1. 本地能跑，OJ 编译错误（Compile Error）\n常见原因：\n 使用了平台特有函数（如 scanf_s）。\n 头文件不全：memset 需要 <cstring>，sort 需要 <algorithm>。\n 使用了某些编译器扩展语法。\n排查要点：\n 先看报错行附近是否是“未声明”“符号找不到”“模板匹配失败”。\n 检查函数和头文件是否跨平台。\n\n2. 本地能跑，OJ 运行错误（Runtime Error）\n高频原因：\n 数组越界（最常见）。\n 野指针/空指针解引用。\n 递归过深导致栈溢出。\n 除以 0、访问空容器。\n典型迷惑现象：\n 结果看起来对，程序结尾才崩。\n说明：\n 轻微越界可能先覆盖无关区域，函数返回时触发栈保护，出现 stack smashing detected 或 Segmentation fault。\n排查要点：\n 优先查数组范围、循环边界、指针有效性。\n 用调用栈定位崩溃点，不要只盯最后一行。\n\n3. 运行超时（Time Limit Exceeded）\n常见原因：\n 死循环。\n 循环变量没更新，或更新方向错误。\n break/return 条件写错，永远触发不到。\n排查要点：\n 每个 while/for 都问一句：它靠什么结束？\n 观察关键变量是否在逼近终止条件。\n\n4. 本地看起来一样，OJ 判 Wrong Answer\n常见原因：\n 多空格、少空格、多换行、少换行、顺序不一致。\n 调试输出未删除。\n 混入不可见字符（如 '\\0'）。\n排查要点：\n 严格按题目格式逐项核对。\n 提交前删除所有调试输出。\n 字符串题重点检查终止符与边界。\n\n5. Dev-C++ 常见陷阱：改了代码像没改\n现象：\n 仍报旧错误，或运行结果仍是旧版本。\n原因：\n 缓存/时间戳问题。\n 旧 exe 没退出，导致新产物未替换。\n处理：\n 重启 Dev-C++。\n 在任务管理器结束残留进程后再编译。\n\n6. 通用建议：自己造“反例”\n建议覆盖：\n 正负数、0、极值。\n 空输入、单元素、全相同、单调序列。\n 字符大小写、空格、换行。\n结论：\n 造边界数据比盲改快得多，能显著提升一次通过率。`
  },
  'oj-helper': {
    section: 'CPP 助教心得',
    title: 'OJ Batch Review Helper | OJ 一键批量审查',
    linkName: 'GitHub：squarlsking/OJHelper',
    linkHref: 'https://github.com/squarlsking/OJHelper',
    body: `做深大 C++ 课程助教时，最累最无聊的工作往往不是「判断对不对」，而是在助教的界面人工确认平时机试成绩，反复点「批阅 → 标记为已阅 → 返回列表」。一学期下来，手腕很容易累。于是我写了一个 Tampermonkey 用户脚本，开源在 GitHub 上，名字叫 OJHelper。\n\n## 它能做什么\n\n- 一键批量审查：自动处理当前页可见的待审查条目\n- 智能延迟：扫描、点击、页面稳定三段延迟，降低页面还没加载完就误点的问题\n- 自动翻页：可选自动翻到下一页继续处理（默认开启，最多 50 页）\n- 数据留在本地浏览器：脚本只在你的浏览器里运行，不经过第三方服务器\n\n## 适合谁用\n\n- 有深圳大学 OJ 后台批阅权限的 C++ 助教 / 课程助教\n- 已安装 Tampermonkey（Chrome / Firefox / Edge 等均可）\n\n## 安装（3 步）\n\n1. 浏览器安装 Tampermonkey 扩展\n2. 新建脚本，把仓库里的 oj-batch-reviewed.user.js 全文粘贴进去并保存\n3. 打开 OJ 后台批阅页，脚本会自动出现「一键审查」按钮\n\n仓库 README 里有更详细的截图与演示视频说明。\n\n## 使用流程\n\n1. 登录学校 OJ 后台\n2. 进入题目批阅页（路径类似 /admin#/contest/review）\n3. 点击页面上的「一键审查」\n4. 脚本会依次：打开待批条目 → 在详情页点「标记为已阅」→ 回到列表；当前页处理完后可按配置自动翻页\n\n## 可调参数（脚本内）\n\n| 参数 | 默认值 | 说明 |\n| scanDelayMs | 500 | 页面扫描间隔 |\n| clickDelayMs | 650 | 两次点击间隔 |\n| settleDelayMs | 900 | 等待页面稳定 |\n| maxClicks | 200 | 单轮最多点击次数 |\n| autoNextPage | true | 是否自动翻页 |\n| maxAutoPages | 50 | 自动翻页上限 |\n\n如果页面加载偏慢，可以适当调大延迟，避免漏点或误点。\n\n## 网络与安全说明\n\n- 脚本默认的 @match 规则面向校内 OJ 后台地址；换网络或域名时需要按 README 修改匹配规则，切勿把内网地址公开到不安全的环境\n- 建议在非高峰时段批量操作，减轻服务器压力\n- 这是辅助工具，不能替代人工对代码与评分的判断；最终责任仍在审查者\n\n## 和「Debug 心得」的关系\n\n上一篇写的是学生侧如何查错；这一篇是助教侧如何少做机械点击。两者都是我在带 C++ 课时的经验沉淀，欢迎 Issue / PR 一起改进脚本。\n\n—— 开源地址见下方链接，MIT 协议，可自由修改使用，方便以后的助教来使用。`
  }
};
