# TeamUp | Текст защиты

[Figma Slides](https://www.figma.com/slides/zQcWUE6ITk7XhTW179YWri/TeamUp-UX-UI-Final-Defense?node-id=3-2) · 5 минут на двоих · Английский A2

Читайте вслух только английские реплики. *Курсивом отмечены действия.* Время отсчитывается с начала выступления.

| Текст | Слайды |
| --- | --- |
| [A · Даниил, капитан](#a) | 1, 3, 6, 7, 9, 10, 13, 14, 15 |
| [B · Напарник, участник](#b) | 2, 4, 5, 6, 8, 11, 12, 13, 14, 15 |

На слайдах 6 и 14 выступают A → B, на 13-м A → B → A → B, на 15-м A → B → A.

**До выступления**

- **A** В [прототипе капитана](https://www.figma.com/proto/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?page-id=5-5&node-id=26-2&starting-point-node-id=26%3A2&scaling=contain&content-scaling=fixed) нажми верхнюю кнопку Create team → Sign in. Оставь форму пустой. В [редакторе](https://www.figma.com/design/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?node-id=26-38) открой Prototype и условие кнопки Continue.
- **B** В [прототипе участника](https://www.figma.com/proto/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?page-id=62-7&node-id=64-683&starting-point-node-id=64%3A683&scaling=contain&content-scaling=fixed) выбери YouthEra → View teams. Оставь на экране две команды. Для слайда 11 используй эту отдельную вкладку.
- **Вместе** Для слайда 13 запустите `Start-TeamUp.cmd`. В новом приватном окне откройте [React](http://localhost:5173/) → My teams → Sign in with demo account. В той же вкладке откройте [Qazaq Coders](http://localhost:5173/#team/qazaq). Весь показ React проведите в ней.

---

## A

**Даниил · Капитан** · Слайды 1, 3, 6, 7, 9, 10, 13, 14, 15

### 01 · TeamUp · 0:00-0:15

Hi! TeamUp helps people in Kazakhstan find teammates for hackathons. Imagine we’re building a calendar for campus events. Who can design our app?

### 03 · Project goals · 0:28-0:42

*Ответь на вопрос B о новичке. Покажи три шага на слайде.*

Yes, they need a junior designer. The captain lists the skills for each role. You can apply once per team and check the result.

### 06 · User flows · Captain · 1:13-1:25

*Начни с верхней схемы. Передай слово B на этом же слайде.*

I describe the project and choose the roles. I check my post before I publish it. Then I review applications.

### 07 · UI kit · 1:36-1:51

Blue buttons are easy to see on a dark screen. We chose Pixelify Sans for titles and Inter for small text. Red shows errors.

### 09 · The captain’s form · 2:05-2:20

*Покажи форму слева и такие же роли в заявке справа.*

I designed the captain’s form. Here I need two developers and one designer. The developers use React. The designer makes event cards in Figma.

### 10 · Figma · Publish a team · 2:20-2:54

*На пустой форме нажми Continue. В редакторе покажи `hasError` в условии кнопки. Вернись в прототип.*

I click Continue. The form is empty. See the red lines? The variable `hasError` works like a switch. When it’s true, we see the errors.

*Hackathon → YouthEra Hackathon 2026 → Continue → Continue → Publish → View announcement. После показа передай слово B.*

I choose YouthEra. Figma fills in the form. I check the roles and publish my post.

### 13 · React · Team · 3:36-3:43

*На слайде 13 открой подготовленную вкладку React. Покажи 3 open spots и передай управление B.*

Here’s Qazaq Coders in React. There are three open places.

### 13 · React · Decision · 3:53-4:13

*После Pending открой My teams → Applicants у Qazaq Coders. У Aigerim S. нажми View profile → Close.*

I check Aigerim’s profile.

*Decline → Confirm decline → Restore → Confirm restore → Accept → Confirm accept. Передай управление B.*

If I click Decline by mistake, I can bring her application back. Now I accept it.

### 14 · Tests · 4:27-4:35

*Вернись на слайд 14. После твоей реплики продолжает B.*

We tested the form and the filters on two screen sizes.

### 15 · Conclusion · 4:45-4:49

*Начни финал. Дай B ответить.*

We found a designer for our app.

### 15 · Questions · 4:55-5:00

*После ответа B закончи выступление.*

Thank you! Do you have any questions?

---

## B

**Напарник · Участник** · Слайды 2, 4, 5, 6, 8, 11, 12, 13, 14, 15

### 02 · Who needs a designer? · 0:15-0:28

*Ответь на вопрос A со слайда 1.*

I can! I know Figma, but this is my first hackathon. Can a beginner like me join Qazaq Coders?

### 04 · Three events · 0:42-0:56

*Покажи три афиши слева направо.*

At PITCH UP, you present a startup idea. At YouthEra, you can join a team. At CADATHON, you work alone.

### 05 · Jobs to Be Done · 0:56-1:13

We used Jobs to Be Done. A captain needs a designer. I want to find a team that needs my skills. That’s why we added a role filter.

### 06 · User flows · Participant · 1:25-1:36

*После фразы A «I review applications» покажи нижнюю схему.*

I compare teams and apply. If I see no results, I clear the filters and try again.

### 08 · Team cards · 1:51-2:05

I designed the search page and the team cards. I can see which teams need a designer and how many places are open.

### 11 · Figma · Find a role · 2:54-3:23

*Открой вкладку участника. Покажи две команды. Role → UI/UX designer → View team.*

I see two teams at YouthEra. I choose the designer role. Only Qazaq Coders is left. I can read about the project and the captain.

*Apply to join → UI/UX designer → Send application.*

I send my application. Next time, I can check my status. I can’t apply twice.

### 12 · From Figma to React · 3:23-3:36

*Вернись на слайд 12.*

We built the app with React and Vite. We used the same card design for each team. The browser saves our changes.

### 13 · React · Apply · 3:43-3:53

*После слов A «three open places» нажми Apply to join → UI/UX designer → Send application. Покажи Pending и передай управление A.*

I apply as a designer. Pending means I’m waiting for an answer.

### 13 · React · Status · 4:13-4:27

*После Confirm accept открой Discover → Applications в шапке. Обнови страницу, затем View application → View team.*

I reload the page. It still says Accepted. There are two places left, both for developers.

### 14 · Next steps · 4:35-4:45

*Продолжи после слов A «two screen sizes».*

Next, we’ll ask students to find a team and see where they need help.

### 15 · Conclusion · 4:49-4:55

*Ответь A после слов «for our app».*

And I found my first hackathon team!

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
