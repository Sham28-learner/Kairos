export interface StoryEnding {
    id: string;
    title: string;
    author: string;
    content: string;
    sparkNote: string;
    votes: number;
    parentId: string | null;
    createdAt: string;
}

export interface StoryData {
    id: string;
    title: string;
    author: string;
    genre: string;
    canon_summary: string;
    canon_ending_full: string;
    cover_url: string | null;
    ending_count: number;
    created_at: string;
    endings: StoryEnding[];
}

export const STORIES_DB: Record<string, StoryData> = {
    '1': {
        id: '1', title: 'Romeo & Juliet', author: 'William Shakespeare', genre: 'Tragedy',
        cover_url: null, ending_count: 142, created_at: '2026-02-20',
        canon_summary: 'The tragic tale of two star-crossed lovers whose deaths ultimately reconcile their feuding families.',
        canon_ending_full: 'Seeing Romeo dead, Juliet takes his dagger and kills herself. The Friar explains the tragedy to the Prince, and the Capulets and Montagues finally end their feud in mutual grief.',
        endings: [
            { id: 'e1', title: 'The Letter Arrives In Time', author: 'QuillMaster_99', content: 'The Friar\'s letter reaches Romeo just hours before he buys the poison. He races back to Verona, arriving at the Capulet tomb to find Juliet stirring awake. Their reunion forces both families to confront their hatred in the light of day.', sparkNote: 'The messenger doesn\'t get delayed by the plague quarantine.', votes: 89, parentId: null, createdAt: '2026-02-25' },
            { id: 'e2', title: 'A Glimpse of Morning', author: 'PoetGhost', content: 'Paris, moved by Romeo\'s grief at the tomb, chooses not to fight. Instead, he helps Romeo carry Juliet\'s body to fresh air. When she wakes, all three must navigate a world that still wants them dead.', sparkNote: 'Paris shows mercy instead of drawing his sword.', votes: 64, parentId: null, createdAt: '2026-02-26' },
            { id: 'e3', title: 'The Secret Peace Treaty', author: 'NeonScribe', content: 'Benvolio, having survived the earlier duels, secretly brokers a peace between the families before the final act. Romeo and Juliet emerge from hiding to discover Verona has changed.', sparkNote: 'Benvolio takes political action behind the scenes.', votes: 42, parentId: 'e1', createdAt: '2026-02-27' },
            { id: 'e4', title: 'Rosaline\'s Warning', author: 'BardsGhost', content: 'Rosaline, Romeo\'s first love, learns of the Friar\'s plan and rides to Mantua herself. She warns Romeo, and together they return to wake Juliet. But Rosaline\'s motives are not entirely selfless.', sparkNote: 'Rosaline re-enters the story as a pivotal character.', votes: 31, parentId: 'e1', createdAt: '2026-02-28' },
        ]
    },
    '2': {
        id: '2', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Tragedy',
        cover_url: null, ending_count: 85, created_at: '2026-02-22',
        canon_summary: 'Self-made millionaire Jay Gatsby falls in a tragic attempt to win back his former lover Daisy Buchanan.',
        canon_ending_full: 'George Wilson, believing Gatsby killed his wife Myrtle, shoots Gatsby in his swimming pool and then turns the gun on himself. Nick arranges a sparsely attended funeral, then leaves New York, disillusioned.',
        endings: [
            { id: 'e5', title: 'Gatsby Leaves West Egg', author: 'TwistWriter', content: 'After the confrontation at the Plaza Hotel, Gatsby realizes Daisy will never leave Tom. He quietly sells the mansion, pays his debts, and vanishes. Decades later, Nick receives a postcard from a small fishing village in the south of France.', sparkNote: 'Gatsby chooses self-preservation over obsession.', votes: 72, parentId: null, createdAt: '2026-02-25' },
            { id: 'e6', title: 'Daisy Confesses', author: 'TragedyLover', content: 'Overcome by guilt, Daisy tells Tom she was driving the car that killed Myrtle. Tom, furious, exposes the truth, and Gatsby is spared. But Daisy is consumed by the scandal, and Gatsby must decide whether to stand by her.', sparkNote: 'Daisy takes responsibility instead of hiding.', votes: 55, parentId: null, createdAt: '2026-02-26' },
            { id: 'e9', title: 'Nick Takes the Fall', author: 'MidwestMuse', content: 'Horrified by Gatsby\'s recklessness, Nick fabricates a story that he was driving the car. He serves a brief sentence. Gatsby and Daisy, shaken by Nick\'s sacrifice, attempt to build a quiet life — but the green light on the dock never stops haunting Gatsby.', sparkNote: 'Nick\'s moral compass drives him to an extreme act.', votes: 38, parentId: 'e6', createdAt: '2026-03-01' },
        ]
    },
    '3': {
        id: '3', title: '1984', author: 'George Orwell', genre: 'Dystopian',
        cover_url: null, ending_count: 67, created_at: '2026-02-24',
        canon_summary: 'Winston Smith rebels against Big Brother only to be crushed and ultimately broken into loving him.',
        canon_ending_full: 'After months of torture in Room 101 at the Ministry of Love, Winston betrays Julia and is broken. He sits at the Chestnut Tree Café, drinks gin, and finally loves Big Brother.',
        endings: [
            { id: 'e7', title: 'The Underground Survives', author: 'RebelInk', content: 'O\'Brien\'s interrogation fails. A mole within the Inner Party smuggles Winston out before Room 101. He and Julia escape through the prole districts to the countryside, where a genuine resistance movement has been growing for decades.', sparkNote: 'The Brotherhood turns out to be real, not a Party fabrication.', votes: 98, parentId: null, createdAt: '2026-02-24' },
            { id: 'e8', title: 'Julia\'s Double Game', author: 'NeonScribe', content: 'Julia was never truly captured. Her "betrayal" in Room 101 was staged. She has been a deep-cover operative for the resistance all along, and Winston\'s arrest was her most dangerous gamble yet.', sparkNote: 'Julia\'s arrest was part of a larger resistance plan.', votes: 67, parentId: null, createdAt: '2026-02-27' },
        ]
    },
    '4': {
        id: '4', title: 'The Immortals of Meluha', author: 'Amish Tripathi', genre: 'Mythological Fiction',
        cover_url: null, ending_count: 112, created_at: '2026-02-21',
        canon_summary: 'A Tibetan tribal chieftain named Shiva is reluctantly drawn into a war between the Suryavanshis and the Chandravanshis, only to discover that the true enemy — the Nagas — may not be evil at all.',
        canon_ending_full: 'Shiva, now recognized as the Neelkanth, launches the Somras-laced weapon at Panchavati, destroying the Naga capital. Sati dies in a brutal attack by the Naga queen. Consumed by grief, Shiva realizes the Somras itself was the true evil — the very elixir he championed. He destroys all remaining Somras, ending an era.',
        endings: [
            { id: 'e10', title: 'Sati Survives the Assault', author: 'VedicDreamer', content: 'Shiva arrives moments earlier at the ambush site. His warriors intercept the Naga assassins. Sati is gravely wounded but survives. Together, they negotiate a fragile peace with the Nagas, and the Somras is reformed rather than destroyed.', sparkNote: 'A few minutes change the timeline of the Neelkanth.', votes: 105, parentId: null, createdAt: '2026-02-23' },
            { id: 'e11', title: 'The Naga Alliance', author: 'MountKailash', content: 'Instead of destroying Panchavati, Shiva chooses diplomacy. He discovers the Nagas are victims of the Somras and forges an alliance. Together, they confront Daksha and rebuild Meluha without the elixir.', sparkNote: 'Shiva becomes diplomat, not destroyer.', votes: 78, parentId: null, createdAt: '2026-02-25' },
            { id: 'e12', title: 'Ganesh\'s Revelation', author: 'LankaScribe', content: 'Ganesh reveals the truth about the Somras to the people of Meluha through a mass gathering, bypassing both kings. The citizens revolt peacefully, and Shiva is freed from the burden of being the sole agent of change.', sparkNote: 'The people choose their own destiny.', votes: 56, parentId: 'e11', createdAt: '2026-02-28' },
        ]
    },
    '5': {
        id: '5', title: 'Scion of Ikshvaku', author: 'Amish Tripathi', genre: 'Mythological Fiction',
        cover_url: null, ending_count: 94, created_at: '2026-02-19',
        canon_summary: 'Prince Ram of Ayodhya is banished to a fourteen-year exile after a devastating attack on the city. In exile, he discovers a larger conspiracy threatening all of India.',
        canon_ending_full: 'After the great war against Raavan, Sita is abducted and then rescued from Lanka. However, Ram, bound by his duty as king, asks Sita to undergo an Agni Pariksha to prove her purity. Humiliated, Sita leaves Ayodhya forever, choosing exile over a kingdom that doubts her. Ram is left with the crown but without the person he loved most.',
        endings: [
            { id: 'e13', title: 'Ram Refuses the Throne', author: 'DharmaWalker', content: 'When the council demands Sita\'s trial, Ram refuses. He abdicates the throne of Ayodhya in favor of Bharat and leaves with Sita to build a new settlement in the forests of Dandak. They create a republic based on equality rather than divine monarchy.', sparkNote: 'Ram chooses love over duty.', votes: 88, parentId: null, createdAt: '2026-02-22' },
            { id: 'e14', title: 'Sita\'s Counter-Trial', author: 'LankaAshes', content: 'Instead of accepting the Agni Pariksha, Sita challenges the entire legal system. She demands a trial of Ram\'s own decisions — his alliances, his treatment of Shurpanakha, and the war itself. The trial shakes Ayodhya to its foundation.', sparkNote: 'Sita turns the interrogation around.', votes: 71, parentId: null, createdAt: '2026-02-24' },
            { id: 'e15', title: 'The Vishwamitra Gambit', author: 'VedicDreamer', content: 'Guru Vishwamitra arrives at the Agni Pariksha and reveals a devastating truth: the trial was engineered by a shadow faction within Ayodhya\'s priesthood. Ram and Sita unite against the internal conspiracy.', sparkNote: 'The real enemy was inside Ayodhya all along.', votes: 45, parentId: 'e14', createdAt: '2026-02-27' },
        ]
    },
    '6': {
        id: '6', title: 'The Immortals of Kalki', author: 'Kevin Missal', genre: 'Mythological Fiction',
        cover_url: null, ending_count: 76, created_at: '2026-02-23',
        canon_summary: 'In a world of gods and demons, Kalki — the prophesied tenth avatar of Vishnu — must rise to end the age of Kali and face the demon lord Kali himself.',
        canon_ending_full: 'Kalki, after assembling his allies and uncovering the truth about his divine heritage, confronts Kali in a final apocalyptic battle. The world is purged of Adharma, but at a staggering cost — almost every ally Kalki cherished has fallen. He stands alone in a reborn world, tasked with building the Satya Yuga from the ashes.',
        endings: [
            { id: 'e16', title: 'Kali Redeemed', author: 'YugaCycler', content: 'Instead of destroying Kali, Kalki discovers that Kali is not pure evil but a corrupted aspect of dharma itself. Through a supreme sacrifice, Kalki absorbs Kali\'s darkness into himself, purifying them both. A new Yuga begins without the need for annihilation.', sparkNote: 'The final avatar finds a third path between mercy and destruction.', votes: 62, parentId: null, createdAt: '2026-02-25' },
            { id: 'e17', title: 'The Avatar Refuses', author: 'RebornScribe', content: 'Kalki, witnessing the destruction prophecy demands, refuses his divine role. He abandons the battlefield and chooses to live as a mortal. Without an avatar, humanity must face the Kali Yuga on its own — and in that struggle, they find their own strength.', sparkNote: 'Free will overrides prophecy.', votes: 49, parentId: null, createdAt: '2026-02-27' },
        ]
    },
    '7': {
        id: '7', title: 'David Copperfield', author: 'Charles Dickens', genre: 'Coming-of-Age',
        cover_url: null, ending_count: 58, created_at: '2026-02-18',
        canon_summary: 'An orphan navigates Victorian England, enduring hardship, love, and betrayal, and ultimately finds his voice as a novelist.',
        canon_ending_full: 'After years of struggle — the cruelty of the Murdstones, the friendship of Steerforth, the betrayal by Uriah Heep, and the death of his beloved child-wife Dora — David finds lasting peace with Agnes Wickfield, whom he finally recognizes as his true love. He becomes a successful author, reflecting on his journey.',
        endings: [
            { id: 'e18', title: 'Steerforth\'s Redemption', author: 'VictorianTwist', content: 'Steerforth does not die in the storm. Washed ashore in France, he lives under a false name. Years later, he reaches out to David, offering to make amends for his betrayal of Emily. David must choose between forgiveness and the memory of those Steerforth destroyed.', sparkNote: 'The charismatic villain gets a second chance.', votes: 44, parentId: null, createdAt: '2026-02-22' },
            { id: 'e19', title: 'Dora Lives', author: 'InkAndQuill', content: 'Dora\'s illness is misdiagnosed. A traveling doctor intervenes and she recovers. David never falls in love with Agnes, and his writing career takes a different turn — lighter, less painful, but perhaps less profound.', sparkNote: 'David\'s first love endures.', votes: 37, parentId: null, createdAt: '2026-02-25' },
            { id: 'e20', title: 'Uriah Heep\'s Empire', author: 'DarkDickens', content: 'Micawber\'s exposure of Uriah Heep fails. Heep consolidates power over Wickfield\'s firm and becomes a magistrate. David must find another way to bring him down — this time through his writing, publishing a thinly veiled novel that sends Victorian society into uproar.', sparkNote: 'The pen becomes the weapon.', votes: 29, parentId: 'e18', createdAt: '2026-02-28' },
        ]
    },
    '8': {
        id: '8', title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Romance',
        cover_url: null, ending_count: 103, created_at: '2026-02-17',
        canon_summary: 'Elizabeth Bennet and Mr. Darcy overcome their pride and prejudice to find love in Regency-era England.',
        canon_ending_full: 'After many misunderstandings, Darcy\'s second proposal is accepted. Elizabeth and Darcy marry, as do Jane and Bingley. Lydia\'s scandalous elopement with Wickham is quietly managed, and the Bennet family is elevated through the advantageous matches.',
        endings: [
            { id: 'e21', title: 'Elizabeth Refuses Again', author: 'RegencyRebel', content: 'Elizabeth, too proud to forgive Darcy\'s original insult, refuses his second proposal as well. She remains unmarried, takes up writing under a pen name, and becomes one of the era\'s most controversial social commentators. Darcy, heartbroken, never marries.', sparkNote: 'Elizabeth chooses independence over love.', votes: 81, parentId: null, createdAt: '2026-02-21' },
            { id: 'e22', title: 'Wickham\'s True Face', author: 'BennetSister', content: 'Before Lydia elopes, Colonel Fitzwilliam exposes Wickham\'s debts and past to the entire regiment. Wickham flees, Lydia is saved from disgrace, and the Bennets owe their rescue to Darcy\'s cousin — creating an entirely different dynamic between Elizabeth and Darcy.', sparkNote: 'The scandal is prevented, not just managed.', votes: 59, parentId: null, createdAt: '2026-02-24' },
        ]
    },
    '9': {
        id: '9', title: 'Frankenstein', author: 'Mary Shelley', genre: 'Gothic Horror',
        cover_url: null, ending_count: 71, created_at: '2026-02-16',
        canon_summary: 'Dr. Victor Frankenstein creates a sentient creature and then abandons it, setting off a chain of tragedy that destroys everyone he loves.',
        canon_ending_full: 'After the creature murders Elizabeth on their wedding night, Victor pursues it to the Arctic. Victor dies aboard Walton\'s ship. The creature, filled with remorse, vows to end its own life on a funeral pyre.',
        endings: [
            { id: 'e23', title: 'The Creature\'s Bargain', author: 'ArcticInk', content: 'Before Victor dies, the creature offers a final deal: it will save Walton\'s ship from the ice in exchange for Victor\'s journal — the only proof of how to create life. Victor agrees. The creature disappears with the knowledge, and decades later, rumors emerge of a hidden society in the mountains.', sparkNote: 'The creature becomes a guardian, not a ghost.', votes: 53, parentId: null, createdAt: '2026-02-20' },
            { id: 'e24', title: 'Victor Accepts', author: 'GothicTruth', content: 'Instead of rejecting the creature, Victor teaches it. He introduces it to society slowly, starting with a remote village. The creature, educated and accepted, becomes a philosopher. Victor\'s guilt never leaves, but he finds a measure of peace.', sparkNote: 'Responsibility replaces rejection.', votes: 46, parentId: null, createdAt: '2026-02-23' },
        ]
    },
    '10': {
        id: '10', title: 'The Odyssey', author: 'Homer', genre: 'Epic',
        cover_url: null, ending_count: 89, created_at: '2026-02-15',
        canon_summary: 'After the Trojan War, Odysseus spends ten years trying to return home to Ithaca, facing gods, monsters, and his own hubris.',
        canon_ending_full: 'Odysseus returns to Ithaca disguised as a beggar, discovers the suitors plaguing his home, and with the help of Telemachus, slaughters them all. He reunites with Penelope, proving his identity with the secret of their marriage bed.',
        endings: [
            { id: 'e25', title: 'Penelope\'s Own Odyssey', author: 'AegeanVoice', content: 'Tired of waiting twenty years, Penelope leaves Ithaca with Telemachus. She travels to Sparta, then Egypt, building a trade network. When Odysseus finally returns, the palace is empty. He must now search for her — and prove he is worthy of her journey.', sparkNote: 'The one who waited decides to stop waiting.', votes: 74, parentId: null, createdAt: '2026-02-19' },
            { id: 'e26', title: 'Odysseus Stays with Calypso', author: 'IslandDrifter', content: 'Athena never intervenes. Odysseus, worn down by decades of suffering, accepts immortality on Calypso\'s island. Telemachus grows into king of Ithaca, ruling wisely. Penelope, believing Odysseus dead, remarries — and is genuinely happy.', sparkNote: 'Everyone finds peace by letting go.', votes: 51, parentId: null, createdAt: '2026-02-22' },
        ]
    },
};

export function getStoryList() {
    return Object.values(STORIES_DB).map(s => ({
        id: s.id, title: s.title, author: s.author, canon_summary: s.canon_summary,
        cover_url: s.cover_url, ending_count: s.ending_count, created_at: s.created_at
    }));
}

export function getStory(id: string) {
    return STORIES_DB[id] || STORIES_DB['1'];
}
