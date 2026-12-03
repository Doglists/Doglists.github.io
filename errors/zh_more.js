/* zh_more.js - 句型级中文对照（自动翻译，非人工释义）
 *
 * 每一项是「英文句型 -> 中文句型」，占位符用 () 捕获、$n 引用。
 * 覆盖高频句式；未命中的条目仍显示模块分类提示。
 * 与 zh.js 的区别：zh.js 是人工写的完整释义（原因/建议），这里只做句子翻译。
 */
var ZH_RULES = [
  [/^File '(.+)' already exists\. Do you want to overwrite the existing file\?$/i,
   '文件「$1」已存在，是否覆盖？'],

  [/^Can't open file (.+)$/i, '无法打开文件：$1'],
  [/^Can't open file (.+) for writing$/i, '无法打开文件（写入）：$1'],
  [/^Can't write to (.+) due to I\/O failure$/i, '写入 $1 失败：I/O 错误。'],

  [/^Acquisition in progress$/i, '正在采集数据…'],
  [/^Looking for devices$/i, '正在搜索器件…'],
  [/^JTAG ready$/i, 'JTAG 已就绪。'],
  [/^JTAG communication error$/i, 'JTAG 通信错误。'],
  [/^Programming device$/i, '正在编程器件…'],
  [/^No device is selected$/i, '未选择器件。'],
  [/^No devices detected$/i, '未检测到器件。'],
  [/^Selected device not found$/i, '找不到所选器件。'],
  [/^Using programming cable (.+)$/i, '使用下载线：$1'],

  [/^Project name is required$/i, '必须填写工程名。'],
  [/^Instance not found$/i, '找不到该实例。'],
  [/^Version not supported$/i, '不支持该版本。'],
  [/^Device part (.+) is illegal$/i, '器件型号「$1」无效。'],
  [/^Family (.+) is illegal$/i, '器件系列「$1」无效。'],
  [/^Assignment (.+)$/i, '赋值/约束：$1'],

  [/^\(High\) (.+)\. Found (.+) node\(s\) related to this rule\.$/i,
   '（高）$1：发现 $2 个相关节点。'],
  [/^\(Medium\) (.+)\. Found (.+) node\(s\) related to this rule\.$/i,
   '（中）$1：发现 $2 个相关节点。'],
  [/^Structure (.+) contains (.+) node\(s\)$/i, '结构 $1 包含 $2 个节点。'],

  [/^Can't place node (.+) in location (.+)$/i, '无法把节点 $1 放到位置 $2。'],
  [/^Can't make the (.+) assignment on the instance (.+)$/i,
   '无法在实例 $2 上设置 $1 约束。'],
  [/^Port (.+) does not exist in primitive (.+) of instance (.+)$/i,
   '实例 $3 的元件 $2 上不存在端口 $1。'],

  [/^Verilog HDL Module Instantiation information at (.+): instance (.+) connects port (.+) to an empty expression$/i,
   'Verilog 实例化提示（$1）：实例 $2 的端口 $3 接的是空表达式。'],
  [/^VHDL package error at (.+): package (.+) is used but not declared$/i,
   'VHDL 包错误（$1）：使用了包 $2 但没有声明。'],
  [/^VHDL attribute error at (.+): predefined attribute (.+) cannot be used in an expression$/i,
   'VHDL 属性错误（$1）：预定义属性 $2 不能用在表达式里。'],
  [/^Verilog HDL error at (.+): multiple configuration default clauses are not allowed$/i,
   'Verilog 错误（$1）：不允许多个 default 分支。'],

  [/^Registers with preset signals will power-up high$/i,
   '带预置信号的寄存器上电即为高电平。'],
  [/^Processing ended: (.+)$/i, '处理结束：$1'],
  [/^Elapsed time: (.+)$/i, '耗时：$1'],
  [/^(.+) has (.+) set to (.+)\.$/i, '$1 的 $2 被设为 $3。'],
  [/^Unable to open the revision settings file for writing$/i,
   '无法以写入方式打开版本设置文件。'],
  [/^Variation file \((.+)\) of the IP megafunction cannot be created$/i,
   '无法创建 IP 宏功能模块的参数文件（$1）。'],
  [/^Library Mapping File (.+) contains one or more syntax errors$/i,
   '库映射文件 $1 存在语法错误。'],
  [/^Found (.+) (.+) blocks in design -- only one (.+) block is allowed$/i,
   '设计中有 $1 个 $2 模块，只允许一个 $3。'],
  [/^Design requires (.+) x(.+) DQS I\/O pins -- selected device cannot contain more than (.+) x(.+) DQS I\/O pins$/i,
   '设计需要 $1 组 $2 位 DQS 引脚，所选器件最多 $3 组 $4 位。']
  ,

  /* --- 第二批：语法、引脚、时序、存储器、编译流程 --- */
  [/^Verilog HDL syntax error at (.+) near text: "([^"]*)";\s*expecting "([^"]*)"/i,
   'Verilog 语法错误（$1）：在「$2」附近，这里期望是「$3」。'],
  [/^Verilog HDL error at (.+): object "([^"]*)" on left-hand side of assignment must have a variable data type$/i,
   'Verilog 错误（$1）：赋值左边的「$2」必须是 reg 类型。'],
  [/^VHDL syntax error at (.+) near text: "([^"]*)";\s*expecting "([^"]*)"/i,
   'VHDL 语法错误（$1）：在「$2」附近，这里期望是「$3」。'],


  [/^Pin (.+) is not assigned to an I\/O bank$/i, '引脚 $1 没有分配到 I/O bank。'],
  [/^Can't fit (.+) pin$/i, '无法分配引脚 $1。'],
  [/^Node "([^"]*)" is not placed$/i, '节点「$1」没有布局。'],
  [/^Node "([^"]*)" is not routed$/i, '节点「$1」没有布线。'],

  [/^Timing requirement (.+) is not met$/i, '时序要求 $1 未满足。'],
  [/^Slack is (.+)$/i, '时序余量：$1'],
  [/^No clock found for (.+)$/i, '找不到 $1 对应的时钟。'],
  [/^Clock (.+) has no target$/i, '时钟 $1 没有目标。'],

  [/^Can't infer register for (.+) because it does not hold its value outside the clock edge$/i,
   '无法为 $1 推断寄存器：它在时钟边沿之外不保持原值。'],
  [/^Inferred (.+) (?:ram|ROM|RAM) block/i, '推断出 $1 个存储器块。'],
  [/^Can't infer (?:RAM|ROM) for (.+)$/i, '无法为 $1 推断存储器。'],

  [/^PLL "([^"]*)" is not locked$/i, 'PLL「$1」未锁定。'],
  [/^Can't implement (.+) because it is not supported in (.+)$/i,
   '$2 不支持 $1，无法实现。'],

  [/^Compilation (?:was|is) unsuccessful\. (.+)$/i, '编译未成功：$1'],
  [/^Quartus Prime (.+) was unsuccessful\. (.+)$/i, 'Quartus $1 未成功：$2'],
  [/^Peak virtual memory: (.+)$/i, '峰值虚拟内存：$1'],
  [/^Total CPU time \(on all processors\): (.+)$/i, 'CPU 总耗时：$1']
];
