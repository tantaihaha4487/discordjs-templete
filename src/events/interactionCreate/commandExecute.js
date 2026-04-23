module.exports = async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = interaction.client.commands.get(interaction.commandName);
  try {
    if (!command)
      return console.error(
        `No command matching ${interaction.commandName} was found.`,
      );
    await command.execute(interaction);
  } catch (error) {
    console.error(`Error executing command ${interaction.commandName}:`, error);
    interaction.reply({
      content: "There was an error while executing this command!",
      ephemeral: true,
    });
  }
};
