#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠٣ — CrewAI: فريق وكلاء بعملية تسلسلية (موضوع ١١ من كورس ٦)
من إعداد أحمد عبدالله

الفكرة من الكورس: بدل وكيل واحد بيعمل كل حاجة، فريق — كل وكيل ليه
دور (role) وهدف (goal) وقصة (backstory)، وكل مهمة (Task) ليها وصف
ومخرَج متوقع ووكيل مسؤول، والـ process بيحدد الترتيب: sequential
(مخرج وكيل = مدخل اللي بعده) أو hierarchical (مدير بيوزّع ويراجع).
مثال الفيديو: وكيل يجيب بيانات، وكيل يكتب تقرير، وكيل يبعت الإيميل.

هنا محاكاة stdlib بنفس المكونات: Agent وTask وCrew بعملية تسلسلية،
و«الموديل» قواعد ديمو لكل دور، وسياق كل مهمة بيعدّي للي بعدها.

التشغيل: python examples/course-06/03_crew_sequential.py
"""

from dataclasses import dataclass, field


@dataclass
class Agent:
    role: str
    goal: str
    backstory: str

    def work(self, task: "Task", context: str) -> str:
        """محاكاة تنفيذ الوكيل لمهمته على سياق اللي قبله."""
        print(f"  [{self.role}] الهدف: {self.goal}")
        print(f"  [{self.role}] السياق الواصل: {context or '(مفيش — أول مهمة)'}")
        result = task.demo_output(context)
        print(f"  [{self.role}] المخرج: {result}")
        return result


@dataclass
class Task:
    description: str
    expected_output: str
    agent: Agent
    demo_output: object = field(repr=False)  # دالة ديمو بدل موديل حقيقي


@dataclass
class Crew:
    agents: list[Agent]
    tasks: list[Task]
    process: str = "sequential"

    def kickoff(self) -> str:
        print(f"الـ Crew بدأ — process={self.process}، "
              f"{len(self.agents)} وكلاء، {len(self.tasks)} مهام\n")
        context = ""
        for index, task in enumerate(self.tasks, start=1):
            print(f"مهمة {index}: {task.description}")
            print(f"  المخرج المتوقع: {task.expected_output}")
            context = task.agent.work(task, context)
            print()
        return context


def main() -> None:
    print("[وضع ديمو — محاكاة CrewAI بـ stdlib، من غير مفتاح API]\n")

    researcher = Agent(
        role="باحث بيانات",
        goal="يجمع أرقام المبيعات الأسبوعية من المصدر",
        backstory="محلل دقيق بيحب الأرقام الموثقة ومبيخمّنش.",
    )
    writer = Agent(
        role="كاتب تقارير",
        goal="يحوّل الأرقام لتقرير قصير مفهوم للإدارة",
        backstory="كاتب أعمال بيختصر من غير ما يضيّع المعنى.",
    )
    sender = Agent(
        role="مسؤول تواصل",
        goal="يبعت التقرير للإدارة بصيغة إيميل جاهزة",
        backstory="منظم وبيعرف مين لازم يوصله إيه وامتى.",
    )

    tasks = [
        Task(
            description="هات مبيعات الأسبوع ده وقارنها بالأسبوع اللي فات",
            expected_output="أرقام موثقة: الحالي والسابق ونسبة التغير",
            agent=researcher,
            demo_output=lambda ctx: "مبيعات الأسبوع: ٤٨ ألف جنيه، اللي فات ٤٠ ألف، التغير +٢٠٪",
        ),
        Task(
            description="اكتب تقرير إدارة من الأرقام اللي وصلتك",
            expected_output="فقرة تقرير واحدة بالأرقام ودلالتها",
            agent=writer,
            demo_output=lambda ctx: f"تقرير: {ctx}. النمو جاي أساسًا من طلبات نهاية الأسبوع.",
        ),
        Task(
            description="جهّز إيميل بالإدارة بالتقرير",
            expected_output="إيميل جاهز للإرسال بعنوان واضح",
            agent=sender,
            demo_output=lambda ctx: f"إيميل [تقرير مبيعات الأسبوع] ← الإدارة: {ctx}",
        ),
    ]

    crew = Crew(agents=[researcher, writer, sender], tasks=tasks)
    final = crew.kickoff()

    print(f"النتيجة النهائية للفريق:\n  {final}")
    print("\nالخلاصة: كل وكيل دور وهدف وقصة، وكل مهمة وصف ومخرج متوقع")
    print("ومسؤول، والتسلسلي بيعدّي مخرج كل واحد سياق للي بعده. والهرمي")
    print("بيزود مدير يوزّع الشغل ويراجع قبل التسليم.")


if __name__ == "__main__":
    main()
