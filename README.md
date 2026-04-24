# discordjs-templete

Minimal Discord.js v14 bot template for developers who want slash commands and event handlers running in minutes.

![Node.js](https://img.shields.io/badge/node-%3E%3D18-339933?style=flat-square&logo=node.js&logoColor=white)
![Discord.js](https://img.shields.io/badge/discord.js-14.26.3-5865F2?style=flat-square&logo=discord&logoColor=white)
![License](https://img.shields.io/github/license/tantaihaha4487/discordjs-templete?style=flat-square)
![Stars](https://img.shields.io/github/stars/tantaihaha4487/discordjs-templete?style=flat-square)
![Last Commit](https://img.shields.io/github/last-commit/tantaihaha4487/discordjs-templete?style=flat-square)

---

## Features

- **Auto command loader** - add a file in `src/commands` and it is picked up at runtime
- **Event-based structure** - keep Discord events isolated in `src/events/<eventName>`
- **Environment-driven config** - bot credentials stay in `.env`, not in code
- **Guild command deploy script** - register slash commands fast for local testing
- **Minimal surface area** - small codebase, easy to audit and extend
- **Node-first workflow** - uses plain `npm` scripts with no framework lock-in
- **Bun-compatible runtime** - install and run with Bun if preferred
- **CommonJS template** - straightforward for JavaScript projects and tutorials

---

## Tech Stack

| Tool       | Version | Why it's used                                    |
| :--------- | :------ | :----------------------------------------------- |
| Node.js    | 18+     | Runtime for the bot and command deploy script    |
| npm        | latest  | Default package manager used by this repository  |
| discord.js | 14.26.3 | Discord API client, gateway events, interactions |
| dotenv     | 17.4.2  | Loads bot credentials from `.env`                |

---

## Getting Started

### Prerequisites

| Requirement         | Version / Link                              | Notes                                                |
| :------------------ | :------------------------------------------ | :--------------------------------------------------- |
| Node.js             | `18+`                                       | Install with `nvm` below                             |
| npm                 | bundled with Node.js                        | This project uses `npm`                              |
| Discord Application | <https://discord.com/developers/applications> | Create bot, copy token, client ID, and test guild ID |

```bash
nvm install 18
nvm use 18
```

### Installation

1. Clone the repository.

```bash
git clone https://github.com/tantaihaha4487/discordjs-templete.git
```

1. Move into the project directory.

```bash
cd discordjs-templete
```

1. Install dependencies.

```bash
npm install
```

1. Create your local environment file.

```bash
cp .env.example .env
```

1. Fill in `.env`.

```env
# Discord bot token from the Developer Portal
BOT_TOKEN=your_bot_token_here

# Application ID from General Information
CLIENT_ID=your_application_client_id_here

# Server ID used for guild slash-command registration
GUILD_ID=your_test_guild_id_here
```

1. Deploy slash commands.

```bash
node src/utils/deploy.js
```

1. Start the bot.

```bash
npm start
```

### Verify It Works

Expected output after a successful start:

```bash
Successfully registered 1 application commands.
Registered command: ping
Registered event: interactionCreate/commandExecute
Logged in as YourBotName#1234
```

---

## Project Structure

```text
.
├── .env.example        # Example environment variables
├── package.json        # Dependencies and npm scripts
├── src/                # Application source
│   ├── commands/       # One file per slash command
│   ├── events/         # Discord.js event handlers grouped by event name
│   └── utils/          # Loaders and command deployment helpers
└── bun.lock            # Bun lockfile for Bun users
```

---

## Environment Variables

| Variable       | Required | Default | Description                                         |
| :------------- | :------- | :------ | :-------------------------------------------------- |
| `BOT_TOKEN` 🔒 | Yes      | None    | Discord bot token used by `client.login()`          |
| `CLIENT_ID`    | Yes      | None    | Discord application ID used when deploying commands |
| `GUILD_ID`     | Yes      | None    | Guild ID where slash commands are registered        |

---

## Usage

### Adding a Command

```js
const { SlashCommandBuilder } = require("@discordjs/builders");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("hello")
    .setDescription("Reply with a greeting"),

  async execute(interaction) {
    await interaction.reply("Hello");
  },
};
```

Create a new file in `src/commands`, export `data` and `execute`, then redeploy commands. The handler loads every `.js` file in that folder automatically when the bot starts.

### Adding an Event

```js
module.exports = async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  console.log(`Received command: ${interaction.commandName}`);
};
```

Create a file inside `src/events/<eventName>/`, where the folder name matches the Discord.js event name. Files under `src/events/ready/` are registered with `client.once(...)`; all others use `client.on(...)`.

---

## License

[MIT](./LICENSE). Use it in personal or commercial projects with attribution.

---

## Acknowledgements

- [discord.js documentation](https://discord.js.org/#/docs)
- [Discord Developer Portal](https://discord.com/developers/applications)
