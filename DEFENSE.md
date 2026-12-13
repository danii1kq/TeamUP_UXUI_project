# TeamUp | Текст защиты на двоих

Расчётное время выступления 12 минут 20 секунд, включая живые демонстрации. После выступления оставьте 5 минут на вопросы. Английские абзацы произносятся вслух. Курсивом выделены команды для показа.

| Кто | Зона ответственности | Слайды |
| --- | --- | --- |
| A, Даниил | Капитан, создание и публикация, ошибки формы, просмотр команды и решения по заявкам | 1, 3, 6, 7, 9, 10, 13-15 |
| B, напарник | Участник, каталог, фильтры, карточка команды и капитана, подача заявки и статусы | 2, 4-6, 8, 11-15 |
| Оба | Структура объявления, единый стиль, проверка переходов и демонстрация кода | 6, 13-15 |

Роли распределены по вашему скриншоту. Перед выступлением сверьте реплики о личном вкладе с фактической работой каждого. Примеры пользователей и команд вымышлены. Работа с источниками была кабинетной, интервью и тестирование с людьми не проводились.

## Подготовка перед защитой

1. Запустите проект в каталоге репозитория. На новом компьютере сначала выполните `npm ci`. Затем запустите `npm run dev -- --port 5173 --strictPort` и оставьте терминал открытым. Для повторного запуска в Windows можно открыть `Start-TeamUp.cmd`.
2. Откройте вкладки [Figma Slides](https://www.figma.com/slides/zQcWUE6ITk7XhTW179YWri/TeamUp-UX-UI-Final-Defense?node-id=3-2), [макет формы](https://www.figma.com/design/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?node-id=26-38), [капитан](https://www.figma.com/proto/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?page-id=5-5&node-id=26-2&starting-point-node-id=26%3A2&scaling=contain&content-scaling=fixed), [участник](https://www.figma.com/proto/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?page-id=62-7&node-id=64-683&starting-point-node-id=64%3A683&scaling=contain&content-scaling=fixed), [React](http://localhost:5173/) и [GitHub](https://github.com/danii1kq/TeamUP_UXUI_project). Проверьте разрешение экрана и масштаб до начала показа. Если ссылки из слайдов блокируются, переключайтесь через Alt+Tab.
3. Начните оба Figma-прототипа заново через Restart. У них независимые сессии. Откройте Variables в редакторе Figma, найдите `formFilled`, `hasError`, `publishModalOpen` и `Search/Event`. Менять исходные значения на защите не требуется. В режиме Prototype выберите Continue на V3, чтобы показать условие.
4. Для чистой репетиции в React откройте My profile и Reset demo data. Это удалит ваши локальные изменения. Во время демонстрации используйте одну вкладку и один адрес. Не вводите настоящие контакты.
5. Если времени мало, в React используйте готовую Qazaq Coders и примите заявку сразу. Не пропускайте живую проверку Figma Variables и кода. Полный вариант ниже использует новую команду Steppe Lab.

## Выступление

### 01 / TeamUp · 0:00-0:30 · A

Imagine a team that has a prototype due this weekend. Two people can write the code, but nobody has tested the sign-up screen. A designer nearby is looking for exactly that kind of project. How do they find each other? Our project, TeamUp, connects people in Kazakhstan through specific hackathon openings. I’ll present the captain’s side, and my partner will show the participant’s experience.

### 02 / The missing role · 0:30-1:10 · B

Let’s take Qazaq Coders, our example team. If I only know the event name, I still have several questions. Does the team need a designer? Is a junior welcome? What would I actually work on? A captain needs to answer those questions repeatedly before anyone can decide whether to apply.

We made the opening the starting point. Here I can see one design spot, the required skills and the project. That is enough information to decide whether to look closer.

### 03 / Project brief · 1:10-1:50 · A

We turned the brief into three checks. First, a captain must describe a project and publish at least one role with a required skill. Second, a participant must be able to find that role and submit one application. Third, a decision must be visible when the participant comes back.

These checks defined the boundaries of our prototype. The web version works on desktop and mobile, and it stores demo data in the browser. Real accounts, messaging and synchronization between devices are outside this version.

### 04 / Event research · 1:50-2:30 · B

*Покажите три афиши. Укажите на YouthEra в центре и CADATHON справа.*

We reviewed the public catalogue on hackathon.kz. It helped us understand how people discover events and see who is looking for teammates. We wanted to make the missing role and its requirements equally easy to find.

The three examples show why event type matters. PITCH UP accepts startup pitches. YouthEra is our hackathon example. CADATHON is an individual competition, so its card opens the event details. Offering team recruitment there would mislead the user. The listings are a fixed sample from December 2026.

### 05 / Jobs to be done · 2:30-3:15 · B

Our audience includes students, junior developers and designers, as well as people who already have a project idea. Jobs to be Done helped us describe what each person is trying to achieve in a particular situation.

When I know my skills and the event, I want to narrow the list so that I can apply with confidence. When a captain has a deadline, they want to compare relevant applicants so they can fill a gap. That led us to use consistent role names from creation through application. These are hypotheses based on the brief and our desk review.

### 06 / User flows · 3:15-4:05 · A, затем B

**A** My flow starts with details, continues to skills and ends with a review before publication. This gives the captain a chance to check the number of places and the experience level. If a required field is missing, we keep the user in the form and explain what needs attention.

**B** My flow starts with a search. I compare teams, check the captain, choose a role and apply. If a filter combination returns nothing, there is a direct way to clear it. If I already applied, the same action opens my status. We mapped these routes separately because the two people make different decisions about the same listing.

### 07 / UI kit · 4:05-4:45 · A

*Нажмите Inspect components and variants. Выберите набор Events / Event card и покажите свойство Event, затем Auto Layout и привязку цвета. Вернитесь к слайдам.*

The dark workspace gives the event posters and primary buttons a clear visual hierarchy. Pixelify Sans gives the headings a recognizable competition theme. Inter handles descriptions and form labels where people need to read quickly.

Here are three variants of the event card. Each keeps the same spacing, date and organizer area. Auto Layout groups those elements, and shared color variables keep the actions consistent. The individual event uses a different call to action.

### 08 / Participant screens · 4:45-5:20 · B

My part of the project is the participant workspace. I focused on what people need to compare before opening a team. The event, available spots, roles and technologies stay in predictable positions on every card.

The detail page answers the next question. What will I actually do? It adds responsibilities, experience level and the captain’s profile. The application reuses the participant’s profile, so the only new decisions are which role to choose and what to say to the captain.

### 09 / The handoff · 5:20-5:55 · A

My part is the captain workspace, including the form, validation, publication and the published team. On the left I can specify two frontend positions and one design position. On the right, the participant sees those same options.

We agreed on a shared structure for the event, roles, skills and spots. That helped us catch a subtle difference. The recommended stack describes the project, while a required skill belongs to a specific role. A designer can join a React team without writing React.

### 10 / Live Figma, captain · 5:55-7:05 · A

*Откройте [прототип капитана](https://www.figma.com/proto/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?page-id=5-5&node-id=26-2&starting-point-node-id=26%3A2&scaling=contain&content-scaling=fixed). Нажмите верхнюю кнопку Create team, затем Sign in и Continue на пустой форме. Не начинайте с кнопки на афише, она сразу подставит данные.*

I’ll try to continue before entering anything. The form stays on this screen. The condition checks formFilled, and the error branch sets hasError to true. You can see the highlighted fields.

*Откройте Hackathon, выберите YouthEra Hackathon 2026. Перейдите через Continue к Skills, затем ещё раз Continue к Review. Нажмите Publish и View announcement.*

Choosing an event loads the preset example in Figma. The event name is stored in a string variable. Now the form is valid, and the same button moves us to Skills. Here is the preview. Publish changes a Boolean variable called publishModalOpen. That makes the confirmation visible. When I open the announcement, I can check the event and both roles.

*Переключитесь в редактор на 10-15 секунд. Покажите условие Continue и привязку видимости окна к publishModalOpen. Не меняйте переменные вручную.*

### 11 / Live Figma, participant · 7:05-8:25 · B

*Откройте [прототип участника](https://www.figma.com/proto/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?page-id=62-7&node-id=64-683&starting-point-node-id=64%3A683&scaling=contain&content-scaling=fixed). На карточке YouthEra нажмите View teams. Выберите Frontend developer и Python. Покажите отсутствие результатов, затем Clear filters.*

The two Figma presentations run independently. I’m using the same sample team on the participant side. YouthEra gives us two teams. When I combine frontend development with Python, neither opening fits. The prototype checks the filters together. Search/No matches makes the recovery action visible.

*Выберите YouthEra, UI/UX designer и React. Откройте Qazaq Coders. Покажите View profile и вернитесь. Нажмите Apply to join, выберите UI/UX designer и нажмите Send application.*

Filtering for a design position on a React project brings us to Qazaq Coders. The team has one design spot. I’ll select it now. The selected role is saved with the application.

*В верхнем меню выберите Discover. Снова откройте Qazaq Coders и нажмите View application.*

The variable Applications/Sent 0 now holds true for this team. The button opens the existing application. That prevents a duplicate. We’ll now show how both roles use the same record in code.

### 12 / Design to code · 8:25-9:15 · B

*Покажите файлы src/ui.jsx, src/model.js и src/style.css в редакторе или на GitHub.*

We built the interface with React and Vite. We mapped the Figma colors to CSS variables and reused components for profiles, roles, buttons and technology tags. The desktop catalogue has two columns. On a phone, cards stack vertically and the workspace navigation moves above the content.

The web version accepts typed input. Each event and team has an ID, so the filter, application and review screens refer to the same data. We save that state in localStorage. It survives a refresh in the same browser. It cannot synchronize two separate devices.

### 13 / Live React · 9:15-10:55 · A, B, A, B

**A** *В [React](http://localhost:5173/) откройте Create team, Sign in with demo account, Use example. Убедитесь, что выбрана Steppe Lab. Нажмите Continue дважды, Publish и View announcement.*

I’m publishing Steppe Lab at YouthEra. It has the same two role types as our example and three places in total. I can edit the text here, and I’ll keep the preset skills for this demonstration.

**B** *Discover, поиск Steppe Lab, View team, Apply to join, UI/UX designer, Send application. Снова откройте View team.*

I’ll apply for the single design spot. After submission, the button says View application. The application is pending. The place is still open because the captain hasn’t decided yet.

**A** *My teams, Applicants у Steppe Lab, View profile, Close. Нажмите Decline и Confirm decline, затем Restore и Confirm restore. Нажмите Accept и Confirm accept.*

A decline moves the request to Archive. I can recover it without asking this person to apply again. Now I’ll accept it. The request moves into Accepted, and the team has two places left.

**B** *Discover, затем Applications в шапке, обновите страницу. Откройте View application и View team.*

The decision survived the reload. The design role is gone from the open positions, and both frontend places are still available. That’s the complete interaction between the two roles.

### 14 / Verification and next steps · 10:55-11:45 · A и B

**A** We checked validation, filtering and application rules with three unit tests. We ran two browser scenarios at desktop and mobile widths. We also evaluated 960 combinations of the saved Figma filter actions, varying the last filter selected. That helped us check whether the order of selection could change the results.

**B** Those checks verify behavior. We still need to find out how easily people understand the product. We would ask students to locate a design role, apply and explain the resulting status. We would measure time, wrong turns and misunderstandings. For a real launch, we would also need accounts and a shared database.

### 15 / Closing and questions · 11:45-12:20 · Оба

**A** My focus was turning a project idea into a clear opening and giving the captain a way to review applicants.

**B** My focus was helping participants compare teams and know what happened after applying. We shared the UI conventions and checked how the two routes fit together.

**A** Our event examples and posters come from hackathon.kz. We used OpenAI Codex for assistance with design edits, implementation, testing and presentation materials. The full credits are in the repository. Thank you. We’re ready for your questions.

## Вопросы комиссии · 5 минут

Ответы короткие. Начинает указанная роль, второй выступающий может показать соответствующий экран.

### 1. What problem does your digital product solve? · A

A participant may know the event but have no idea which team still needs their skills. A captain may need one specific role before a deadline. TeamUp makes the opening, requirements and application status visible in one place.

### 2. Who are your target users? · B

Our primary audience is students and early-career developers, designers and analysts in Kazakhstan. Our second group is team captains who have an idea or an existing team and need to fill specific positions.

### 3. What is the purpose of your JTBD analysis? · B

It connects a situation to an action and an outcome. For example, someone with limited time needs to narrow the list quickly. That led us to combine filters and offer a clear recovery path when there are no results.

### 4. What are the main user roles in your project? · A

The captain publishes openings, defines skills and reviews requests. The participant searches, checks the team and captain, applies and tracks a decision. A person may act in either role on different projects.

### 5. Why did you design separate User Flows for each role? · A

The captain needs to avoid publishing incomplete information. The participant needs to avoid applying to the wrong role or sending a duplicate. Separate flows made the different failure cases easier to see and test.

### 6. How did you develop your UI Kit? · A

We started from recurring elements in the workspace. We organized colors, spacing, typography, buttons, fields, chips and opening cards. We reused those decisions in the event components and checked the layouts with the actual event names.

### 7. Why did you choose this color palette and typography? · B

Sky blue draws attention to the main action against the dark navy surfaces. Red is paired with a text explanation on errors. Pixelify Sans gives headings a competition feel, while Inter keeps longer descriptions, labels and requirements readable.

### 8. How did you use Components, Variants, and Auto Layout in Figma? · A

The event card is a reusable component set. Its Event property selects one of three variants. Instances appear on the home screens. Auto Layout controls the stack of poster, information and actions, and the horizontal spacing between cards.

### 9. What are Figma Variables, and how did you use them? · B

A variable stores a typed value that a design property or prototype action can reference. We use color variables for the palette, strings for the selected event and role, and Booleans for visibility and decisions. For example, changing Applications/Sent 0 changes what the next click does.

### 10. How does your interactive prototype work? · A

A click can update several variables and then navigate. An empty form reveals errors. A valid example opens the next step, and publication shows a confirmation. The participant flow combines filters and remembers which teams received an application. Both flows use presets in separate Figma sessions.

### 11. How did you convert your Figma design into code? · B

We transferred tokens into CSS, built reusable React components and moved the business rules into model.js. Each application references a team ID and a role. Vite runs and builds the app. Playwright checks desktop and mobile interactions in Chromium.

### 12. What challenges did you face during development? · Оба

**A** One challenge was counting places correctly. We calculate remaining spots from accepted applications for each role. A pending or archived request does not consume a spot.

**B** Two teams can share an event. Updating only the display label would have broken the filters. We checked the combined filters in different orders and verified the empty state and reset action.

### 13. What would you improve in the next version of your product? · Оба

**B** I would test the wording and filter order with students. I would measure whether they can find a suitable opening and explain the status without help.

**A** I would add verified accounts, server-side storage and safeguards against two captains filling the last spot simultaneously. A later version could notify participants when the decision changes.

## Быстрые ориентиры для живого показа

| Что показать | Где | Наблюдаемый результат |
| --- | --- | --- |
| Ошибка капитана | V3, пустая форма, Continue | `hasError` включает подсказки, форма остаётся на месте |
| Выбор события | V3, Hackathon | `eventMenuOpen` показывает список. YouthEra заполняет пример и меняет `formFilled` |
| Публикация | V5, Publish | `publishModalOpen` показывает окно успеха |
| Поиск участника | P02, фильтры | `Search/Show 0` и другие флаги управляют карточками, `Search/No matches` показывает пустое состояние |
| Повторная заявка | P09 после Send application | `Applications/Sent 0` направляет к статусу вместо новой формы |
| Решение в коде | Applicants → Archive → Restore → Accept | Accepted, осталось два места, роль дизайнера закрыта |
| Хранение | React, обновить страницу | Сохраняются профиль, объявления и статусы в пределах одного браузера |

## Источники и инструменты

- Исходные материалы команды включают бриф TeamUp, [макеты и UI Kit](https://www.figma.com/design/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?node-id=11-2) и TeamUp_Captain_workspace.html.
- Даты, названия, организаторы и афиши взяты из [PITCH UP](https://hackathon.kz/hackathon?slug=pitchup-startup-battle-2026), [YouthEra](https://hackathon.kz/hackathon?slug=youthera-hackathon-2026) и [CADATHON](https://hackathon.kz/hackathon?slug=cadathon-international-2026). Права на афиши принадлежат их авторам.
- Шрифты Pixelify Sans и Inter через Fontsource, дополнительные иконки Lucide. Использованы Figma, Figma Slides, React, Vite, Playwright, Prettier и GitHub. Презентация собрана без стороннего шаблона.
- OpenAI Codex помог проверить источники, обновить макеты, настроить интерактивные сценарии, написать и протестировать код, подготовить слайды и текст выступления. Согласуйте описание вашего вклада с тем, что вы действительно сделали и можете объяснить.
