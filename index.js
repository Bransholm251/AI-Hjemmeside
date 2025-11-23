function addMessage(text, sender) {
    const div = document.createElement('div');
    div.className = 'msg ' + sender;
    div.textContent = (sender === 'user' ? 'Dig: ' : 'Pong: ') + text;
    document.getElementById('chat').appendChild(div);
    document.getElementById('chat').scrollTop = chat.scrollHeight;
}


function botReply(msg) {
    const m = msg.toLowerCase();
    if (m.includes('regler')) return 'Standard regler: 10 kopper fyldt med vand, 2 bordtennisbolde, kast bolden ned i koppen så bliver den fjernet. Det hold der først fjerner de andres kopper vinder.';
    if (m.includes('houserule') || m.includes('ny regel')) return 'Husregel: Trickshots tæller trippelt';
    if (m.includes('trickshot')) return 'Her er nogle trickshots: Mellem benene, hånd for øjene, bounce, wall bounce ';
    if (m.includes('drikke')) return 'Man plejer at drikke øl til beerpong';
    if (m.includes('turnering')) return 'For en 8 mands turnering: Del jer op i 4 hold, 2 på hver, alle spiller mod alle.' +
        ' 10 minutter til hver kamp. Sejr = 3, Uafgjort = 1, Nederlag = 0. Vinderen af turneringen er det hold med flest point';
    if (m.includes('holdnavn')) return 'Her er nogle holdnavne: The beer team, Team calculator, Team red, The hot ones, The gang, Team Iphone is superior, Team EK, Guldbergsgade gang, Beer pong legends';
    return 'Prøv at spørge mig om reglerne, nye regler, et holdnavn eller om turneringer!';
}


function send() {
    const input = document.getElementById('input');
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    input.value = '';
    addMessage(botReply(text), 'bot');
}


document.getElementById('sendBtn').addEventListener('click', send);
document.getElementById('input').addEventListener('keydown', e => {
    if (e.key === 'Enter') send();
});
