# TeamUp | Текст защиты на двоих

[Figma Slides](https://www.figma.com/slides/zQcWUE6ITk7XhTW179YWri/TeamUp-UX-UI-Final-Defense?node-id=3-2) · Английский A2-B1 · Около 11 минут с демонстрацией

**A · Даниил** ведёт часть капитана. **B · Напарник** ведёт часть участника. Английский текст произносите вслух. *Курсивом отмечены действия на экране.*

## До выступления

- **A** Открой [прототип капитана](https://www.figma.com/proto/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?page-id=5-5&node-id=26-2&starting-point-node-id=26%3A2&scaling=contain&content-scaling=fixed). Нажми верхнюю кнопку Create team → Sign in. Оставь форму пустой. В [редакторе](https://www.figma.com/design/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?node-id=26-38) выбери Continue во вкладке Prototype.
- **B** Открой [прототип участника](https://www.figma.com/proto/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?page-id=62-7&node-id=64-683&starting-point-node-id=64%3A683&scaling=contain&content-scaling=fixed) в отдельной вкладке. Начни с главной страницы.
- **Вместе** Запустите `Start-TeamUp.cmd`. Откройте [React](http://localhost:5173/) в новом приватном окне. Для слайда 13 используйте одну вкладку на двоих.

## Выступление

### 01 / TeamUp · 0:00-0:32 · A

Imagine it’s Friday evening. We need to show our app on Sunday. We have two developers, but we need a designer to test the sign-up page. A designer at our university is looking for a project. How do we find each other?

That’s why we built TeamUp. It helps people in Kazakhstan find teammates for hackathons. I’ll show the captain’s side, and my partner will show how to join a team.

### 02 / The missing role · 0:32-1:02 · B

Let’s say I’m that designer. I see that Qazaq Coders is building a calendar for students. It sounds interesting, but can a beginner join? What would I actually do?

The team needs one junior designer to make event cards and test the sign-up page. I know Figma, so I’d like to learn more.

### 03 / Project brief · 1:02-1:35 · A

We started with three questions. Can a captain explain the project and list the skills they need? Can a student find that role and apply? If the student comes back tomorrow, can they see the captain’s answer?

Our demo works on phones and computers. It saves data in one browser. We left real accounts and chat for later.

### 04 / Event research · 1:35-2:05 · B

When we compared these events, we noticed that the same button didn’t make sense for all three.

At PITCH UP, you can present a startup idea alone or with a team. At YouthEra, you can look for teammates. But at CADATHON, everyone works alone. So the last card opens the event details.

### 05 / Jobs to be done · 2:05-2:42 · B

Our main users are students, junior developers, designers and team captains. We used Jobs to Be Done to understand what each person needs and why.

For example, I want to join YouthEra and use my Figma skills. The captain needs a designer before Sunday. To help us find each other, we use the same role name in the captain’s form, the filters and the application.

### 06 / User flows · 2:42-3:27 · A → B

**A** As captain, I start with my project idea. Then I add the skills and say how many people I need. Before I publish, I can check everything. If I miss a field, the form shows me where to fix it.

**B** As a participant, I start with a question. Which team should I join? I compare teams, read about the captain and choose a role. If I find no teams, I can clear the filters. After I apply, I can come back and check my status.

### 07 / UI kit · 3:27-4:07 · A

We chose a dark background so the posters and blue buttons are easy to see. Pixelify Sans gives the titles a video game look. We use Inter for longer text because it’s easy to read.

*При показе карточек открой Inspect components and variants → Events / Event card. Покажи Event и Auto Layout.*

In Figma, we made one event card with three versions. Auto Layout keeps the spacing even. We can also change the button color on all three cards with one variable.

### 08 / Participant screens · 4:07-4:42 · B

I designed the search page, team cards and application form. I put the roles and open places in the same spot on every card. This makes it easy to compare teams.

The team page tells me what I’ll do and who the captain is. My profile is already in the form, so I just choose a role and write a short message.

### 09 / The handoff · 4:42-5:18 · A

I designed the captain’s screens. When I create a team, I can say that we need two frontend developers and one designer. The student sees the same choices when they apply.

Here’s a question we had to answer. If our team uses React, does our designer need to write React code? No. That’s why each role has its own list of skills. The designer can use Figma while the developers use React.

### 10 / Live Figma, captain · 5:18-6:21 · A

*В прототипе капитана нажми Continue на пустой форме. На словах «Here’s how it works» покажи условие кнопки в редакторе.*

I’ll click Continue before I fill in the form. See the red lines? They show me what’s missing.

Here’s how it works. The button checks a variable called `formFilled`. Right now it’s false, so Figma sets `hasError` to true. That’s when the red lines appear.

*Вернись в прототип. Hackathon → YouthEra Hackathon 2026 → Continue → Continue → Publish → View announcement.*

I’ll choose YouthEra. Figma fills in our example, and the same button takes me to Skills. I can check both roles before I publish.

When I click Publish, `publishModalOpen` becomes true. That opens this window. Now I can view my post.

### 11 / Live Figma, participant · 6:21-7:31 · B

*В прототипе участника выбери YouthEra → View teams → Frontend developer → Python. Покажи пустой результат и нажми Clear filters.*

I’m using a separate Figma prototype for the student. Here are two teams at YouthEra. I’ll choose Frontend developer and Python. The list is empty because neither team matches both filters. I can clear them and try again.

*YouthEra → UI/UX designer → React → View team. Открой View profile, вернись к команде, затем Apply to join → UI/UX designer → Send application.*

This time I’ll look for a design role on a team that uses React. Here’s Qazaq Coders. I can check the captain’s profile, choose the design role and send my application.

*Discover → открой Qazaq Coders ещё раз → View application.*

Look at the button now. It says View application. Figma remembers that I already applied. I can check my status, and I can’t apply twice.

### 12 / Design to code · 7:31-8:08 · B

*На слайде 12 покажи, как меняется расположение карточек на телефоне.*

We built the web app with React and Vite. In Figma, we designed one team card. We turned it into a React component. Each card shows a different team, but the layout stays the same.

On a computer, you see two cards side by side. On a phone, you see one card per row. We save the data in the browser, so it’s still there after a refresh.

### 13 / Live React · 8:08-9:40 · A → B → A → B

*В React нажми Create team → Sign in with demo account → Use example. Проверь Steppe Lab и YouthEra. Дважды нажми Continue, затем Publish → View announcement.*

**A** Let’s try both roles in the app. I’ll create Steppe Lab for YouthEra. We need two frontend developers and one designer. That gives us three open places.

*Discover → найди Steppe Lab → View team → Apply to join → UI/UX designer → Send application.*

**B** I’ll apply as a designer. My status is Pending. I’m waiting for the captain’s answer, so the design spot is still open.

*My teams → Applicants у Steppe Lab → View profile → Close. Затем Decline → Confirm decline → Restore → Confirm restore → Accept → Confirm accept.*

**A** I can read the message and check the profile. What if I click Decline by mistake? The application goes to the archive. I can click Restore to bring it back. Now I’ll accept it. The student only had to apply once.

*Discover → Applications в шапке → обнови страницу → View application → View team.*

**B** I’ll refresh the page. It still says Accepted. And when I open the team, the design role is gone. Both developer places are still open.

### 14 / Verification and next steps · 9:40-10:23 · A → B

**A** Does the order of the filters matter? If I choose React first and then the event, I should get the same teams. We checked 960 combinations in Figma. We also tested the app on large and small screens.

**B** Next, we’d like to ask students to find a design role, apply and explain their status. We’ll see how long it takes and where they need help. We’d also like to add real accounts and a shared database.

### 15 / Closing and questions · 10:23-10:55 · A → B → A

**A** Remember our team on Friday evening? We needed a designer. I designed the tools that helped the captain explain the role and choose a teammate.

**B** I worked on search and applications. Now, as the designer, I know I’m on the team. And my first job is to test that sign-up page.

**A** Thank you for listening. We’re ready for your questions.

---

<details>
<summary>13 коротких ответов на вопросы комиссии · отдельно от выступления</summary>

| № | Тема | Ответ |
| --- | --- | --- |
| 1 | Проблема | **A** Students can find teams that need their skills. |
| 2 | Аудитория | **B** Students, developers and designers in Kazakhstan. |
| 3 | JTBD | **B** It helps us see what users need. A student may need to find a role quickly. |
| 4 | Роли | **A** A captain builds a team. A participant looks for a role. |
| 5 | Два пути | **A** Captains choose people. Participants choose teams. |
| 6 | UI kit | **A** We made buttons and cards we can use again. |
| 7 | Цвет и шрифт | **B** Blue stands out. Inter is easy to read. |
| 8 | Компоненты | **A** One card has three versions. Auto Layout keeps the spacing even. |
| 9 | Variables | **B** A variable can remember my event or role. |
| 10 | Прототип | **A** An empty form shows errors. A complete form lets me continue. |
| 11 | Код | **B** We used React for cards and CSS for colors. |
| 12 | Сложности | **A** I had to count open places after each decision. **B** I had to make the filters work together. |
| 13 | Улучшения | **B** I’d test the search. **A** I’d add real accounts. |

</details>
