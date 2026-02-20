const { Client, GatewayIntentBits, Partials, ActionRowBuilder, ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle, Events } = require('discord.js');
require('dotenv').config();

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
    partials: [Partials.Channel]
});

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});client.on(Events.InteractionCreate, async interaction => {

    // /panel コマンドで「購入」ボタンを出す
    if (interaction.isChatInputCommand()) {
        if (interaction.commandName === 'panel') {

            const button = new ButtonBuilder()
                .setCustomId('buy')
                .setLabel('購入')
                .setStyle(ButtonStyle.Success);

            const row = new ActionRowBuilder().addComponents(button);

            await interaction.reply({
                content: '購入はこちらから',
                components: [row]
            });
        }
    }

    // ボタン押したらフォーム（モーダル）を出す
    if (interaction.isButton()) {
        if (interaction.customId === 'buy') {

            const modal = new ModalBuilder()
                .setCustomId('purchaseModal')
                .setTitle('購入フォーム');

            const productInput = new TextInputBuilder()
                .setCustomId('product')
                .setLabel('商品番号')
                .setStyle(TextInputStyle.Short)
                .setRequired(true);

            const quantityInput = new TextInputBuilder()
                .setCustomId('quantity')
                .setLabel('個数')
                .setStyle(TextInputStyle.Short)
                .setRequired(true);

            const row1 = new ActionRowBuilder().addComponents(productInput);
            const row2 = new ActionRowBuilder().addComponents(quantityInput);

            modal.addComponents(row1, row2);

            await interaction.showModal(modal);
        }
    }

    // フォーム送信されたら受付メッセージ返す（今はテスト用）
    if (interaction.isModalSubmit()) {
        if (interaction.customId === 'purchaseModal') {

            const product = interaction.fields.getTextInputValue('product');
            const quantity = interaction.fields.getTextInputValue('quantity');

            await interaction.reply({
                content: `注文受付\\n商品番号: ${product}\\n個数: ${quantity}`,
                ephemeral: true
            });
        }
    }

});

client.login(process.env.DISCORD_TOKEN);
