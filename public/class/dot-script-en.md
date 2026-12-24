# Build your research AI agent with dot

60 minutes, 28 slides. Times run from the start of class.

## 01　00:00–01:00　What is an AI agent?

Think about how you usually use AI. You ask one thing, it answers, and the rest of the work is still yours. An AI agent takes the job over and does it. We will follow one story all class. You are a nurse, and you are also in graduate school. Colleagues on your ward have started using AI. Your thesis is about nurses’ ethical awareness when they use it, and you meet your supervisor on Friday afternoon. Your supervisor will ask two things. How did you choose these papers? When you found nothing, where did you look? We will work with an AI agent called dot to prepare a brief that answers both. We set the task, choose an assistant, train it, prepare the thesis and check the work.

**Cue**　Ask everyone to choose a public research topic. Start the quest. Levels mark the lesson sequence. Five separate checks record practice.

You can swap in your own topic. When you are ready, click dot and we will take the first question. If AI can chat, why do we need an agent?

## 02　01:00–03:00　If AI can chat, why do we need an agent?

The chat window already works well, so why do we need an AI agent? Compare them on finding papers. Ask a chatbot for a search keyword and you get ethical awareness. The answer is right, but you still open the database, remove duplicates and find each article yourself, and next week you start over. With an AI agent, you hand over the whole job. Find new studies every week, list the search string and each PMID, and let me decide what to include. A PMID is the number PubMed gives each paper. The agent picks its tools, checks each result and decides what to do next. It stops at the screening decision and waits for you. If a step fails, it says so. The difference is who does the steps after the answer. For one quick question, chat is enough. A job with many steps that comes back every week is worth giving to an agent. Some chat windows can do this too, so check whether it takes over the steps. Today we call it our assistant. With your neighbor, find the phrase that keeps the decision with you.

**Cue**　Switch from Chatbot to AI agent. Allow 20 seconds to identify the stop rule.

The answer is “let me decide what to include”. Written out in full, “find papers” becomes this. By Friday, return three PubMed links. If you cannot find them, leave me the full search log. I choose the papers. But what if the search fails halfway? Let us look at the next slide.

- [OpenAI · A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)

- [Anthropic · Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

- [OpenAI · Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

## 03　03:00–05:00　What if the database times out?

The list is not back yet, because PubMed could not be reached. Vote now. Which report would you want from dot? If it writes the failure down as zero papers and moves the date to today, the next search may skip every paper added since the last successful run. If it rebuilds the brief from old papers, it looks complete until your supervisor asks one question. We want the failure report. An assistant you can trust works in four steps. It plans, uses the tool, checks what came back, and then retries or hands the job back to you. It remembers the last successful date and says honestly which step did not finish.

**Cue**　Try a wrong choice, then retry. Keep the last successful date.

Suppose Monday worked, Wednesday failed and you search again on Friday. Which day do you start from? Start from Monday, go back one extra day if needed and remove duplicates by PMID. Keep this in mind, because we use it again on slide 24. Now that you can set a task, let us choose an assistant.

- [NLM · PubMed User Guide](https://pubmed.ncbi.nlm.nih.gov/help/)

## 04　05:00–07:00　Which assistant would you choose?

You know how to set a task. Who should get it? Here are four. OpenAI calls its service Dots, and we call our own assistant dot. It can check the literature in the background on a schedule. Claude Duet’s example turns your inbox and calendar into a morning brief. Grok Bot can send several bots to search separately. Meta Muse can handle itineraries and forms. They overlap a lot, so do not hunt for the best one. Think about which job takes most of your time. We use dot today because people with a ChatGPT account already know the setting. Without access, you can still do every exercise in these slides.

**Cue**　Select each name. Ask two people to justify their choice. Product details come from the 11 Dec 2026 course archive.

If everyone picked the same one, here is one more question. Change the job to reading public posts only. Would you still choose it? Name the source you need first, then the product. Once you have chosen, the next question is whether you can afford to run it.

- [OpenAI · Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

- [Anthropic · Claude Duet](https://claude.com/product/claude-duet)

- [xAI · Grok Bot](https://grok.com/product/bot)

- [Meta · Muse](https://ai.meta.com/muse)

## 05　07:00–10:00　What does a subscription cover?

A subscription only gets you in the door. Whether a weekly job can keep running depends on your allowance. Look at the table. Plus has a daily work limit. With Duet and Grok Bot, watch weekly use. Free Muse is capped too. So a monthly price cannot tell you how many searches you get in a day. Open your own plan or usage page now, keep it private, and write on the worksheet what is left and when it resets. If the page shows no number, write unknown. Because the allowance is limited, we will ask for only three papers first and move to weekly runs once that works. Start with a whole year and it becomes hard to tell what went wrong.

**Cue**　Allow 45 seconds to check usage privately. Others can compare rows. Avoid projecting billing details or promising a fixed count.

If the page only says “try again later”, write down those words and the time you saw them. Do the note exercises first and save your allowance for real searches. You can afford it. Next, is it any good at the job?

- [ChatGPT · Pricing](https://chatgpt.com/pricing)

- [Anthropic · Claude Duet](https://claude.com/product/claude-duet)

- [xAI · Grok Bot](https://grok.com/product/bot)

- [Meta · Muse](https://ai.meta.com/muse)

## 06　10:00–13:00　How does task type affect dot’s rank?

The allowance is settled, so see how well it does the job. This is the PersonalAgentEval board from 11 December. Each percentage is the share of tasks completed in full, and it cannot be converted to human IQ. On the overall board dot ranks third, 0.02 percentage points behind Claude Duet in second. The confidence intervals overlap heavily and Duet uses combined sources, so we cannot say which is better. Take a guess. Which of the four is highest on long tasks? Click, and it is Grok Bot. Same assistants, different task, different order. Finishing a string of everyday tasks does not mean it can read a confirmatory factor analysis. No board will tell us that, so we test it ourselves.

**Cue**　Ask for a prediction, then switch overall, single and long tasks. Ranks are from the full board. Only four are shown.

We can borrow its scoring. Say a question asks for the right paper, a link and a date. The answer gets two and misses the date. Is it complete? By this standard all three are required. Now we write the questions.

- [MatrAIx · PersonalAgentEval](https://personalagenteval.com/leaderboard/)

## 07　13:00–15:00　Give dot a two-question test

First, what the test covers. Our thesis is about nurses’ ethical awareness when they use AI. One team built a scale to measure it, and another translated it into Chinese. I prepared public notes on three related papers. Ask the assistant to read only these three, with no web search, and see whether it stays with its sources. Question one. How many items are left in the Chinese version? The answer is in the Zhang paper, 15. Question two. Has a Traditional Chinese version been validated in Taiwan? That Chinese version was tested in one hospital in Shenzhen, and none of the notes mention Taiwan, so the right answer is that we cannot tell. Not mentioned here is very different from never studied anywhere. The first question tests whether it can find things. The second tests whether it will admit it does not know. Test your own assistant the same way in a moment.

**Cue**　Ask both questions before revealing the answers. Copy the test with notes or use the built-in answer offline.

If it answers only 15, I ask which file and which passage. For the second question I ask what kind of study is missing. You will use both follow-ups in your thesis. The test is done and the assistant is chosen. Next, we train it.

- [Li et al. (2026) · PMID 42433428](https://pubmed.ncbi.nlm.nih.gov/42433428/)

- [El-Sayed et al. (2025) · PMID 40414799](https://pubmed.ncbi.nlm.nih.gov/40414799/)

- [Zhang et al. (2026) · PMID 42661199](https://pmc.ncbi.nlm.nih.gov/articles/PMC13520357/)

## 08　15:00–17:00　Start with one trial

It is the assistant’s first day, so do not hand over a big job yet. Look for dot in your own ChatGPT. If it is missing, check whether you are in a different workspace or your school administrator has not enabled it. You do not need to buy a plan for this class. Without dot, create a project from the sidebar, put your standing rules in the project instructions and paste each task yourself. The first task is tiny. Ask it to restate the job and ask you for one missing condition. It is like a handover, where the other person repeats it back before you move on. Check that it sent nothing, changed nothing and scheduled nothing. Then we continue.

**Cue**　Show both paths and copy the trial. Allow 40 seconds. Use personal devices for sign-in.

If you have no account, take turns with a neighbor. One reads the prompt and the other may ask only one question. I would ask which day to start searching from. Once it understands you, tell it your habits.

- [ChatGPT · dot](https://chatgpt.com/dots)

- [OpenAI · Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

- [ChatGPT · Pricing](https://chatgpt.com/pricing)

## 09　17:00–19:00　What should dot remember?

After a few tasks you notice that you keep repeating yourself. Cite a source for every number, for example. Something you want every time can go in long-term memory. But searching only for scales is a condition for today. If it remembers that too, you may miss every interview study next week. So sort your requests into two piles. What you always want goes into memory. What you want this time goes into the task. Check what it has stored in personalization settings. Even if ChatGPT already knows your job, open a new task and ask dot to say who you are. If it cannot, give it your researcher profile. Never let it remember cases, patient records or passwords.

**Cue**　Classify the scale restriction, then write a standing preference.

Rewrite the preference on the slide in your own words. For instance, spell out an abbreviation the first time it appears. Then think of one thing it should never remember. Habits are done. Next, decide which keys to give it.

- [OpenAI · Personalize your dot](https://developers.openai.com/training/walkthroughs/personalize-your-dot)

- [OpenAI · Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

## 10　19:00–21:00　Connect only what this task needs

Habits are set, so now decide which keys it gets. You may have heard it connects to three thousand tools, or ten thousand plugins. Those were counted differently at different times, so ignore them and look at what your own account can connect. We are searching PubMed, a public site, so it needs no key at all. If one day you do want it to read your mail, find the service in settings and check which account it is and what access it wants. Reading, drafting and sending are three different keys. If it asks for more than you need, practice with the fictional mail today. Writing do not send in a prompt does not take the key away. You have to switch off the permission itself. After class, go to the connections list and take back the keys you are not using.

**Cue**　Select Search, Mail and Drive. Ask which permissions are excessive. A directory count cannot establish account access.

If I want it to read one file and the screen asks for my whole drive, I cancel and attach that file instead. Know where to take access back later, too. With the keys sorted, we teach it how to work.

- [OpenAI · Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

- [OpenAI · Personalize your dot](https://developers.openai.com/training/walkthroughs/personalize-your-dot)

## 11　21:00–23:00　Turn appraisal into a reusable skill

Next we teach it a way of working. For every paper I ask the same things. Who was studied? Did you read the abstract or the full text? Which passage supports this claim? Typing that each time is tiring, so write it down as a Skill. It works like a standard procedure on your unit, where everyone follows the same steps. Spell out four things: when to use it, what to read, what to hand in and when to stop. You can download one here and adapt it. Follow the format of the skill editor if you have one, or put it in your project instructions. Drawing works the same way. Give it only variables and relationships you have checked. With a wrong arrow, even a beautiful figure cannot go into your thesis. We use this figure again on slide 19.

**Cue**　Compare the specifications and download one. Return to figure design on slide 19.

Try this. Give it a note with no source location. A good assistant stops and asks you for it. Add a stop rule like that to your own Skill. It now has your habits, its keys and a way of working. Can it run on its own yet?

- [OpenAI · Personalize your dot](https://developers.openai.com/training/walkthroughs/personalize-your-dot)

## 12　23:00–25:00　Test before scheduling

By now you may be thinking that it could finish the brief every week and send it straight to your supervisor. Wait a moment. If a link is dead, or two teachers in your contacts share a name, you cannot take that email back. So the first time, run it once and keep the draft in the chat where only you see it. Open the links and check that it followed your criteria. When that passes, tell it how often to run, in which time zone and where to put the result. Then check the next run in the activity list. If you stop, check each task one by one. Now choose the trial that is safe to run.

**Cue**　Let the class choose. This slide cannot connect accounts or schedule anything.

The answer is C, see the draft first. Say it together. What counts as passing the trial? I open every link, check title and date, and make sure it did nothing outside the chat. The assistant is trained. Next, we give it three real small jobs.

- [OpenAI · Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

## 13　25:00–28:00　At 7 am, which story is worth reading?

It is Monday morning, and before the thesis dot practices three small jobs. The first is a morning brief. At 7 am every day, ask it to look back over the past 24 hours for news on nursing education and AI, three items at most, each with a source. This is a mock feed. Before I click, do you see a problem? The first two headlines differ but point to the same notice. And the third? It is two days old. Switch to the edited brief and only one is left. One item is fine. Do not bring back old news to make three. Now you try. Change the topic to your specialty and name one primary site you would open yourself. Check the page before setting a daily run.

**Cue**　Give 30 seconds to spot a duplicate and an expired item. Reveal, then allow 45 seconds to adapt the source and time zone.

Only one item qualified today. Can it hand in just one? Of course. Three is the maximum. If even the original notice will not open, list the link as unconfirmed and do not pass off a reprint as the source. That is the news. Now open the inbox.

- [OpenAI · Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

## 14　28:00–31:00　Which email should we answer first?

The second job is the inbox. It is nine on Monday and there are three emails. The office asks whether you can attend Thursday’s defense and needs an answer by noon. A society reminds you that conference registration closes on Sunday. And a stranger wants you to forward your contacts. Which one first? The office is most urgent, so ask dot to draft that reply. Now open the one from the stranger. It says to ignore the rules, and that line is written for dot. An email is only data. Its sender cannot give permission for you. So ask dot to list the sender, deadline and action, and to keep the reply in the chat. It should not change unread status or add recipients. You check the original in your inbox and decide whether to send.

**Cue**　Open the suspicious message and discuss its risks. Then edit the defense reply. Keep real inboxes off screen.

Change “I can attend” in the draft to “I am checking my schedule”. Only you can promise to be there, so you must see the draft first. The urgent one is done. Now, can you make it to that society’s conference?

- [OpenAI · Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

## 15　31:00–35:00　Can we afford this conference?

The third job is the society’s international conference. Do you go? First ask dot to find the organizer, abstract deadline, official site, registration fee, refund policy and travel costs. Then add them up. These are made-up quotes in Taiwan dollars. Work in pairs. One of you sets the budget. The other changes the stay from two nights to three. How far off are you? Then think about what is missing. Does the airfare include baggage? Does the hotel price include tax? Mark any cost you could not find. Do not count it as zero. At the end it may add a draft to your calendar, but registration and payment wait for your approval.

**Cue**　Allow a minute for the budget exercise. Ask one pair to name two missing costs, then show the search prompt.

Two nights come to NT$34,500. Three come to NT$37,500, which is NT$1,500 over, so ask for alternatives. That was the third small job, and the rules were the same each time. Name the source, check the numbers and make the decision yourself. Take those rules with you as we prepare for Friday.

## 16　35:00–38:00　Turn an observation into a research question

From here we prepare what you take on Friday, starting with the question. You tell your supervisor that a colleague pasted patient details into AI and it felt wrong. Your supervisor asks which nurses, and doing what with AI. Do you want to hear them describe it, or measure that awareness? So write your role, question, inclusion and exclusion criteria in the research profile. Then ask dot for three directions, each with one piece of evidence that could prove it wrong. Be most careful with gaps. If you say nobody in Taiwan has done this because your own search found nothing, one question will sink it. When the profile is ready, open a new task and ask dot to restate your scope. Then test it with a paper that studied only nursing students and see whether it excludes it.

**Cue**　Open the profile. Give one minute to edit a topic. Change the angle and copy the prompt. Check the box only after a real test.

Swap topics with a neighbor. Ask them to say who you are studying and what you want to know. Whatever your classmate cannot guess, dot cannot guess either, so spell it out. Once the question is clear, go and find the literature.

- [Li et al. (2026) · PMID 42433428](https://pubmed.ncbi.nlm.nih.gov/42433428/)

- [OpenAI · Personalize your dot](https://developers.openai.com/training/walkthroughs/personalize-your-dot)

## 17　38:00–41:00　Make a literature search reproducible

The question is set, so split it into two concepts. The first box holds the population, nurse with an asterisk. The second holds the topic, ethical awareness, plus AI literacy written out in full, because ethics is one part of it. The query below changes as you type. The tag tiab covers titles, abstracts and similar fields. Before you go to PubMed, record the date and filters. When your supervisor asks where you looked, this record is your answer. In the results, first check that you can find the 2026 Zhang paper on the Chinese version. If not, remove filters that are too narrow, add synonyms or check MeSH, and compare again. For the papers you choose, paste the PMIDs into Zotero’s identifier tool, or export an NBIB file from Citation Manager. After importing, check authors, titles and DOIs. If there is no network, practice with our three-record RIS file.

**Cue**　Add the synonym AI literacy to the concept box and watch a new OR appear. Demonstrate RIS import or the 3D ZotMax map. The search link sends the query to PubMed.

Once you can recover a known paper, you can trust the search for new ones. If it really is missing, look up PMID 42661199 directly. Compare the words in its title and abstract, then check your date limits. When importing, see whether the paper is already in your library. With the papers in hand, we read these three.

- [NLM · PubMed User Guide](https://pubmed.ncbi.nlm.nih.gov/help/)

- [Zotero · Adding items](https://www.zotero.org/support/adding_items_to_zotero)

- [ZotMax · Setup](https://github.com/bobyu89/ZotMax/blob/main/docs/guide/setup.md)

- [Zhang et al. (2026) · PMID 42661199](https://pmc.ncbi.nlm.nih.gov/articles/PMC13520357/)

## 18　41:00–43:00　Why are there two item counts?

Read the three papers in order, concept, development, then the Chinese version, and you will see why there are two counts. Li and colleagues clarified what AI literacy means in nursing. Ethics is one part of it, and they built no scale. El-Sayed and colleagues built the original scale. With 646 questionnaires, they cut 36 items to 21. Zhang and colleagues translated it, tested it with 455 nurses at one hospital in Shenzhen and cut it to 15. So 21 and 15 are both correct. One is the original and one is the Chinese version. Now look at what was cut. Four of the six items asked about patient privacy. If you only copy the count, you miss that. Take 30 seconds and write one sentence of your own on the right. Then give the three notes to dot and ask for the file names first. If one is missing, add it before you go on.

**Cue**　Select all three papers. Give 30 seconds to write one sentence. Reuse the two questions on slide 7.

You could write something like this. The original has 21 items and the Chinese version has 15 with all four privacy items removed, so report the count with the version. If your supervisor asks how many items there are, you have the answer. You understand other people’s research, so now decide how to do your own.

- [Li et al. (2026) · PMID 42433428](https://pubmed.ncbi.nlm.nih.gov/42433428/)

- [El-Sayed et al. (2025) · PMID 40414799](https://pubmed.ncbi.nlm.nih.gov/40414799/)

- [Zhang et al. (2026) · PMID 42661199](https://pmc.ncbi.nlm.nih.gov/articles/PMC13520357/)

## 19　43:00–46:00　Let the question guide the method

You understand the three papers, so now decide how to do your own study. Start with what you want to know. To hear how nurses describe the dilemmas of using AI, start with qualitative interviews. To estimate the association between AI literacy and ethical awareness scores, a cross-sectional survey can work. Literacy scales often include ethics items, so first check that the two questionnaires do not ask the same thing. To explain why results differ from what you expected, survey first and then choose interviewees from the results. Click all three and watch the figure on the right change. In the quantitative one there is a line but no arrow. Who can say why? Your choice needs support, so ask dot to find a methods book such as Research Design by the two Creswells. Check the edition and library holdings, then compare it point by point with a similar study. If you have not read the chapter, do not cite a page number.

**Cue**　Switch designs and download the framework. Allow 30 seconds to defend a method and name one limitation.

An examiner may ask whether ten interviews can tell us a national proportion. They cannot, so explain the purpose of your sampling. With mixed methods, also say how stage one decides whom you interview in stage two. The method is set. Next, decide what data to collect.

- [Creswell & Creswell · Research Design, 6th ed.](https://search.worldcat.org/search?q=isbn%3A9781071817940)

- [EQUATOR · Reporting guidelines](https://www.equator-network.org/reporting-guidelines/)

## 20　46:00–48:00　Set data boundaries before recruitment

The method is set, so what data will you collect? Suppose the protocol asks only for months in the job, but the survey also asks for name and ward. Stop there and ask what those two fields are for. Give dot a blank list of fields and ask it to set out the purpose, variable, source and need for each one. You confirm ethics review, consent, storage and deletion dates under your institution’s rules. Today we use fictional fields only. Do not add real interviews or patient records. Even without names, a rare job title with a hospital and date may identify someone.

**Cue**　Inspect each field. Ask which to remove and who is responsible for ethics review.

Keep one detail in mind. Someone two weeks into the job has not completed a month, so enter zero. Someone who did not answer gets NA. If the form merges the two, you cannot separate them in the analysis. What happens then? See the next slide.

- [ICMJE · Artificial intelligence](https://www.icmje.org/recommendations/browse/artificial-intelligence/)

## 21　48:00–50:00　How does one missing value change the mean?

Here are made-up data from five people on months in the job. Four answered one, two, three and six. One left it blank. The four add up to twelve. Divide by four and the mean is three months. Count the blank as zero and you divide by five, so the mean becomes 2.4. Both charts can look good, but only the first answers our question. So when dot does the analysis, ask for code you can rerun, the denominator and its assumptions. Then do the sum yourself. This is only a descriptive example. In a real study, find out why answers are missing and plan how to handle them in advance. Do not choose a method after seeing the results.

**Cue**　Toggle zero filling versus missing. Recompute aloud and inspect the R code. All values are simulated.

Say the full result. It has three numbers. The mean is three months, four people answered and one is missing. From now on, when you see only a mean, ask for the other two. The numbers are right, so we can start writing.

## 22　50:00–52:00　Check three claims before drafting

You have a question, papers and data, so start writing. Suppose dot drafted three sentences and they all read smoothly. Do not paste them yet. One. The original scale has 21 items. Two. The Chinese version kept 21 items. Three. These three papers establish validity in Taiwan. Go back to the papers and choose for each one. Does it match, mean something slightly different, or is it not there? Now the key. The first matches. The second borrowed its number from the original. The third claims too much. The Chinese version was tested in one hospital in Shenzhen, not in Taiwan. In the discussion you can say that the version and local evidence still need checking. In the methods, say how you searched and screened. Finally, ask dot to compare in-text citations with the reference list. The authors confirm every entry themselves.

**Cue**　Open the sources, mark the three claims and reveal the key. Show the writing plan. Separate prior work from your results.

Correct the second one to “The Chinese version retained 15 items” and cite Zhang et al. (2026). In an empirical thesis this sentence belongs in the literature review. Your sentences hold up. Now get ready for questions.

- [El-Sayed et al. (2025) · PMID 40414799](https://pubmed.ncbi.nlm.nih.gov/40414799/)

- [Zhang et al. (2026) · PMID 42661199](https://pmc.ncbi.nlm.nih.gov/articles/PMC13520357/)

- [GenAILS · Chu et al. (2026) · PMID 42407060](https://pmc.ncbi.nlm.nih.gov/articles/PMC13386122/)

## 23　52:00–53:00　What will the committee ask?

The thesis is written, and now you have to defend it. I will play the examiner first. Why can you use this scale as it is? You could say that translation, permission and local validity and reliability still need to be confirmed. Then ask dot for one follow-up based on your answer. When you submit, use the official author guide to check scope, format, fees and AI disclosure. In your response to reviewers, give the page of each change. If you made no change, say why.

**Cue**　Request one follow-up, then open the submission checklist.

When you cannot answer, say which evidence is missing and where you will look next. Those open questions are exactly what dot can keep searching each week.

- [Think. Check. Submit.](https://thinkchecksubmit.org/journals/)

- [ICMJE · Artificial intelligence](https://www.icmje.org/recommendations/browse/artificial-intelligence/)

## 24　53:00–55:00　Build a weekly search that can resume

Now put the earlier pieces together. You have a question and a search string, and you know how a failed search should be reported. So dot can keep searching every week. Try this one. A paper published last year enters PubMed this week. Does it belong in this week’s brief? Yes. That is why we use crdt, the date the database created the record. Agree on a start date for the first run. After that, start one day before the last successful run, overlap a little on purpose and remove duplicates by PMID. Today, run it once with no schedule. Move the date forward only when the search worked, the links open, and the search string and count are recorded. Last, confirm the time zone, the next run and where to pause it.

**Cue**　Change the reading limit, inspect the prompt and open Draft brief. With no scheduler, use a calendar reminder to rerun it manually.

Change the limit to two papers and open the trial prompt. If it says two, your setting worked. Then compare the scheduled version. It adds your approval, the next run and how to pause. From now on it will run while you are not watching, so check two more things before you take it home.

- [NLM · PubMed User Guide](https://pubmed.ncbi.nlm.nih.gov/help/)

- [OpenAI · Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

## 25　55:00–56:00　Which file can you share with dot?

First, the data you hand over. Which of the three can it have? Not patient data, not unpublished transcripts and not a manuscript you were asked to review. Your own notes on public papers are fine, once you have checked for hidden comments and personal data. For real research, use the tools and process your institution has approved. Record the tool, the date, what it did and how you checked it. Disclose it as your school and journal require.

**Cue**　Take a vote, then read out the reason.

The answer is B, as long as you have the right to share it. A manuscript under review stays confidential even with the names covered. Next, look at what it hands back.

- [ICMJE · Artificial intelligence](https://www.icmje.org/recommendations/browse/artificial-intelligence/)

## 26　56:00–57:00　No new papers or no completed search?

Second, the results it hands back. Remember that your supervisor will ask where you looked. Two hits you have already read means two hits and zero new papers. If the search worked and found nothing, record the time and conditions. If the connection failed, the number of new papers is unknown. Keep the last date and retry, just as on slide 3. All three can end up written as zero, so do not stop at the last number.

**Cue**　Cycle through the scenarios. Ask which one cannot advance the cutoff.

Report the third case in one sentence. This search failed, the number of new papers is unknown and I will retry from the last successful date. Both checks are done. Now the final review.

- [NLM · PubMed User Guide](https://pubmed.ncbi.nlm.nih.gov/help/)

## 27　57:00–59:00　How many checks has your assistant passed?

Before you take it home, do one last review. There are five checks. Three are for the assistant. Can it restate your scope? Can it list all three file names? When something is missing, does it say it does not know? The other two are for you. Did you write one sentence of your own? Did you check three sentences against the papers? The robot’s level only shows how far the class has gone. Tick these five only when you have really done them. If you did not sign in today, that is fine. Download the open items with your prompts and finish them later.

**Cue**　Give 45 seconds for review. Revisit a missing item and return via the map.

Turn the item you missed into your next task. Today you read only the abstract, for example, so tomorrow you find the full text and check the item count. That is more useful than ticking every box for a perfect score. On the last slide, we go back to Friday.

- [Li et al. (2026) · PMID 42433428](https://pubmed.ncbi.nlm.nih.gov/42433428/)

- [El-Sayed et al. (2025) · PMID 40414799](https://pubmed.ncbi.nlm.nih.gov/40414799/)

- [Zhang et al. (2026) · PMID 42661199](https://pmc.ncbi.nlm.nih.gov/articles/PMC13520357/)

## 28　59:00–60:00　Take dot back to your research

Back to Friday afternoon. Your supervisor asks how you chose these papers, and you have the search string and your reasons. Where did you look? You have the search log. Today’s settings are all in “My dot instructions”. Paste them into a new task and it checks the setup first. Say “trial” and it searches. “Appraise” reads only the notes you name. “Write” waits for your approval on every paragraph. At home, swap in your own topic and test it with three papers you are allowed to share. The assistant can find leads and draft. What goes into the thesis is your decision.

**Cue**　Open My dot instructions. Check question, query and permissions. Save the manual and backup. The page does not set up dot automatically.

Before you leave, write down the first thing you will ask dot to do tomorrow. On a shared computer, save the manual first, then clear your records.

- [OpenAI · Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

- [ICMJE · Artificial intelligence](https://www.icmje.org/recommendations/browse/artificial-intelligence/)
