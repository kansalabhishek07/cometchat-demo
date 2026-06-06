# CometChat Demo

A simple React + Vite chat app using the [CometChat React UI Kit](https://www.cometchat.com/docs/ui-kit/react/overview).

## Setup

1. Create a free app at [app.cometchat.com](https://app.cometchat.com) and copy your **App ID**, **Region**, and **Auth Key**.

2. Create a **`.env`** file (Vite does not read `.env.example`):

```bash
cp .env.example .env
```

3. Fill in `.env` with your App ID, region (`in`, `us`, or `eu`), and Auth Key.

4. **Restart** the dev server after changing `.env`:

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Test two users

1. Open `http://localhost:5173` in a normal browser window and sign in as **User 1**.
2. Open the same URL in an incognito/private window and sign in as **User 2**.
3. In each window, open the **Users** tab, select the other user, and send a message.
4. Messages appear in real time without refreshing.

CometChat ships pre-created test users `cometchat-uid-1` through `cometchat-uid-5` in every new app.
