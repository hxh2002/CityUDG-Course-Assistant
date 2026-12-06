
(function(){
  "use strict";
  const A=window.DSA,D=A.DATA,req=D.requirements,C=D.curriculum;
  const esc=A.esc;
  document.querySelectorAll("[data-planner-link]").forEach(link=>link.href=A.plannerUrl);
  const courses=new Map(D.courses.map(c=>[c.code,c]));
  const courseLink=code=>`<a href="${esc(A.courseUrl(code))}">${esc(code)}</a>`;
  const list=items=>`<ul class="guide-list">${items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
  function catalog(codes,lastHeading="先修 / 预备知识",detail=c=>[
    c.prerequisite && `<strong>先修：</strong>${esc(c.prerequisite)}`,
    c.precursor && `<strong>预备知识（Precursor，非硬性先修）：</strong>${esc(c.precursor)}`
  ].filter(Boolean).join("<br>") || "—"){
    return `<div class="table-wrap"><table><thead><tr><th scope="col">课号</th><th scope="col">课程名称</th><th scope="col">学分（CUs）</th><th scope="col">${esc(lastHeading)}</th></tr></thead><tbody>
      ${codes.map(code=>{
        const c=courses.get(code);
        return `<tr><th scope="row">${courseLink(code)}</th><td>${esc(c.zh)}<br>${esc(c.en)}</td><td>${esc(c.credits)}</td><td>${detail(c)}</td></tr>`;
      }).join("")}
    </tbody></table></div>`;
  }
  document.getElementById("guide-content").innerHTML=`
    <section class="guide-hero">
      <div><span class="eyebrow">PROGRAMME GUIDE</span><h1>DS 培养方案与选课规则</h1>
      <p>理学硕士（数据科学） · Master of Science in Data Science · ${esc(C.cohort)}</p>
      <p>官网培养方案更新于 ${esc(C.updatedOn)}。目录与学分规则不等同于学期开课；班次、时段和个人选课权限以 SIS 为准。</p></div>
      <div class="big-stat"><strong>${req.graduation}</strong><span>毕业总学分 CUs</span></div>
    </section>

    <section class="guide-section">
      <h2>一、项目目标与毕业结构</h2>
      <p>${esc(C.aims)}</p>
      <h3>学习成果</h3>
      <ol class="guide-list">${C.learningOutcomes.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
      <p>${esc(C.accreditation)}${esc(C.changeNotice)}</p>
      <div class="stat-grid">
        <div><strong>${req.normalYears}</strong><span>正常学制（年）</span></div>
        <div><strong>${req.maxYears}</strong><span>最长修读（年）</span></div>
        <div><strong>${req.universityRequirement}</strong><span>University Requirement</span></div>
        <div><strong>${req.core}</strong><span>Core Courses</span></div>
        <div><strong>${req.elective}</strong><span>Elective Courses</span></div>
        <div><strong>${req.grii}</strong><span>GRII 最低要求</span></div>
      </div>
      <p>毕业 ${req.graduation} CUs = UR ${req.universityRequirement} + 核心 ${req.core} + 选修 ${req.elective} + GRII ${req.grii}。</p>
      <div class="link-row"><a class="button button-quiet" href="${esc(D.links.programme)}" target="_blank" rel="noreferrer">查看官网培养方案 ↗</a></div>
    </section>

    <section class="guide-section">
      <h2>二、官网课程目录</h2>
      <p>点击课号查看课程详情。目录收录不表示本学期开课；「—」表示此版培养方案未列明先修或预备知识，不代表没有选课限制。</p>
      <h3>大学要求（UR）· ${req.universityRequirement} CUs</h3>
      ${catalog([...C.ur.required,...C.ur.chooseOne],"修读要求",c=>C.ur.required.includes(c.code)?"必修":"二选一")}
      <h3>核心 · ${req.core} CUs</h3>
      ${catalog(C.core)}
      <h3>选修 · ${req.elective} CUs（目录共 ${C.electives.length} 门）</h3>
      <div class="notice">至少 ${C.electiveRule.minCityUHKCourses} 门选修须来自 CityU(HK) 数据科学项目开设的名单。${esc(C.electiveRule.note)}</div>
      ${catalog(C.electives)}
    </section>

    <section class="guide-section">
      <h2>三、官网 GRII 规则与目录</h2>
      <p>GRII 修读范围：${req.grii}–${C.grii.maxCredits} CUs。</p>
      ${list(C.grii.rules)}
      ${catalog(C.grii.courses,"注册学期与修读规则",c=>esc(c.requirement))}
      <div class="notice"><strong>交换学分：</strong>${courseLink(C.grii.exchange.course)} ${esc(courses.get(C.grii.exchange.course).en)} → ${courseLink(C.grii.exchange.replaces)}。${esc(C.grii.exchange.note)}</div>
    </section>

    <section class="guide-section">
      <h2>四、旧班会阶段性建议（非官网毕业要求）</h2>
      <p>2026-08-24 入学班会建议：研一约 ${req.year1Target} CUs（UR ${req.year1Breakdown.ur} + 核心 ${req.year1Breakdown.core} + 选修 ${req.year1Breakdown.elective}），研二约 ${req.year2Target} CUs。</p>
      <h3>2026/27 Semester A 新生选课建议</h3>
      <div class="semester-formula">
        <div><strong>1</strong><span>一门思政课</span></div><b>+</b>
        <div><strong>3</strong><span>三门核心课</span></div><b>+</b>
        <div><strong>2</strong><span>两门选修课</span></div><b>=</b>
        <div class="total"><strong>${req.semATarget.total}/${req.semATarget.totalMax}</strong><span>CUs</span></div>
      </div>
      <p>三门核心课为 ${C.core.filter(code=>courses.get(code).firstSemesterRequired).map(courseLink).join("、")}，合计 ${req.semATarget.core} CUs；两门选修课合计 ${req.semATarget.elective} CUs。${esc(req.semATarget.urNote)}</p>
      <h3>研二路径示例</h3>
      <div class="table-wrap"><table><thead><tr><th>方案</th><th>组合</th><th>学分</th><th>说明</th></tr></thead><tbody>
        ${D.year2Plans.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}
      </tbody></table></div>
      <div class="notice warning">旧班会资料提到的 27 个专业学分、RP6002 的 GPA 3.3 或导师推荐信门槛，未获本版官网培养方案确认，不作为官网硬性要求；实际报名条件请向项目方确认。</div>
    </section>

    <section class="guide-section">
      <h2>五、SIS 选课与课表资料（GMT+8）</h2>
      <p><strong>2026/27 Semester B：</strong>${esc(D.semesterB.registrationNote)} <a href="${esc(D.semesterB.calendarUrl)}" target="_blank" rel="noreferrer">查看 ARRO 校历 ↗</a></p>
      <h3>2026/27 Semester A 注册时间线（历史资料）</h3>
      <div class="timeline">${D.registration.map(x=>`<div class="timeline-item"><strong>${esc(x.label)}</strong><span>${esc(A.formatCNDate(x.start))} → ${esc(A.formatCNDate(x.end))}</span><p>${esc(x.note)}</p></div>`).join("")}</div>
      ${list(D.publicTimetableNotes)}
      <p>操作路径：登录 SIS → Homepage → Manage Classes → 搜索课程 → 选课 / 加退选。</p>
      <div class="link-row"><a class="button button-primary" href="${esc(D.links.sis)}" target="_blank" rel="noreferrer">打开 SIS ↗</a></div>
    </section>

    <section class="guide-section">
      <h2>六、学术管理资料参考</h2>
      <p>以下来自学术管理资料，并非此次官网课程目录更新内容；以最新正式规定为准。</p>
      <div class="rule-grid">
        <div><strong>CGPA</strong><p>${esc(D.academicRules.cgpa)}</p></div>
        <div><strong>考试红线</strong><p>${esc(D.academicRules.exam)}</p></div>
        <div><strong>学分负荷</strong><p>${esc(req.semesterLoad)}</p></div>
        <div><strong>重修</strong><p>${esc(D.academicRules.repeat)}</p></div>
        <div><strong>考勤</strong><p>${esc(D.academicRules.attendance)}</p></div>
        <div><strong>学术诚信</strong><p>${esc(D.academicRules.integrity)}</p></div>
        <div><strong>学业预警</strong><p>${esc(D.academicRules.warning)}</p></div>
      </div>
    </section>

    <section class="guide-section">
      <h2>七、联系方式</h2>
      <div class="contact-grid">${D.contacts.map(x=>`<div><strong>${esc(x.topic)}</strong><span>${esc(x.who)}</span><p>${esc(x.contact)}</p></div>`).join("")}</div>
    </section>`;
})();
