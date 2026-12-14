# TeamUp | 5 минут на двоих · A2

**A · Даниил** отвечает за капитана. **B · Напарник** отвечает за участника. Читайте только английские реплики. *Курсивом выделены действия.*

**До старта** откройте [Figma Slides](https://www.figma.com/slides/zQcWUE6ITk7XhTW179YWri/TeamUp-UX-UI-Final-Defense?node-id=3-2) и подготовьте вкладки.

- [Капитан](https://www.figma.com/proto/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?page-id=5-5&node-id=26-2&starting-point-node-id=26%3A2&scaling=contain&content-scaling=fixed) → Create team → Sign in. Оставьте форму пустой. В [редакторе](https://www.figma.com/design/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?node-id=26-38) откройте условие Continue.
- [Участник](https://www.figma.com/proto/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?page-id=62-7&node-id=64-683&starting-point-node-id=64%3A683&scaling=contain&content-scaling=fixed) → YouthEra → View teams. Должны быть две команды.
- Запустите `Start-TeamUp.cmd`. В приватном окне откройте [React](http://localhost:5173/) → My teams → Sign in with demo account. В той же вкладке откройте [Qazaq Coders](http://localhost:5173/#team/qazaq).

## Слайды 1-9 · 0:00-2:00

**01 · A** Hi! This is TeamUp. Our hackathon starts on Saturday. We have two developers. Who can design our app?

**02 · B** I can! I know Figma. But how can I find your team?

**03 · A** On TeamUp, captains post open roles. You can apply and check the answer.

**04 · B** At YouthEra, you can join a team. At CADATHON, you work alone.

**05 · B** We used Jobs to Be Done. For example, I know Figma. I want a team that needs a designer. So we added a role filter.

**06 · A** As captain, I describe the project and post a role.

**06 · B** I find a team, choose a role and apply.

**07 · A** Blue buttons are easy to see. We use Pixelify Sans for titles and Inter for small text.

**08 · B** I designed the search page and the team cards. Each card shows the open roles.

**09 · A** I designed the captain’s form. I need two developers and one designer. You can see the same roles on both screens.

## 10 · Figma · 2:00-2:40

*Капитан → Continue. В редакторе покажи `hasError`.*

**A** The form is empty. See the red lines? The variable `hasError` works like a switch. When it’s true, the red lines appear.

*Hackathon → YouthEra → Continue → Continue → Publish → View announcement.*

**A** I choose YouthEra. Figma fills in the form. Now I can check the roles and publish my post.

## 11 · Figma · 2:40-3:10

*Участник → Role → UI/UX designer → View team.*

**B** I see two teams. I choose the designer role. Now I see only Qazaq Coders.

*Apply to join → UI/UX designer → Send application.*

**B** I send my application. Now I can check my status. I can’t apply again to the same team.

## 12 · React + Vite · 3:10-3:25

**B** We built the app with React and Vite. We used the same cards and colors as in Figma. The browser saves our data.

## 13 · React · 3:25-4:30

*Открой Qazaq Coders в React.*

**A** There are three open places on our team.

*Apply to join → UI/UX designer → Send application.*

**B** I apply as a designer. Pending means I’m waiting for an answer.

*My teams → Applicants у Qazaq Coders → Aigerim S. → View profile → Close → Accept → Confirm accept.*

**A** I check Aigerim’s profile and accept her application. That fills the last design spot.

*Discover → Applications → обнови страницу → View application → View team.*

**B** I reload the page. It still says Accepted. The team only needs two developers now.

## 14 · Next steps · 4:30-4:45

**A** We tested the app on large and small screens.

**B** Next, we want to test it with students.

## 15 · Questions · 4:45-5:00

**A** We found our designer.

**B** And I found a team before Saturday!

**A** Thank you! Any questions?

---

<details>
<summary>13 коротких ответов на вопросы комиссии · отдельно от выступления</summary>

| № | Тема | Ответ |
| --- | --- | --- |
| 1 | Проблема | **A** We help people find teammates. |
| 2 | Аудитория | **B** Students, developers and designers in Kazakhstan. |
| 3 | JTBD | **B** It helps us understand what users want to do. |
| 4 | Роли | **A** A captain starts a team. A participant joins it. |
| 5 | Два пути | **A** Captains choose people. Participants choose teams. |
| 6 | UI kit | **A** We made buttons and cards we can use again. |
| 7 | Цвет и шрифт | **B** Blue stands out. Inter is easy to read. |
| 8 | Компоненты | **A** One card has three versions. Auto Layout keeps the spacing even. |
| 9 | Variables | **B** A variable can remember my event or role. |
| 10 | Прототип | **A** An empty form shows errors. A complete form lets me continue. |
| 11 | Код | **B** We used React for cards and CSS for colors. |
| 12 | Сложности | **A** Counting open places. **B** Making filters work together. |
| 13 | Улучшения | **B** I’d test the search. **A** I’d add real accounts. |

</details>
