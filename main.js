let rubrica = {
    contacts: [
        {nome : 'Nicola', telefono : '3331111111'},
        {nome : 'Lorenzo', telefono : '3332222222'},
        {nome : 'Paola', telefono : '3333333333'}
    ],

    mostra_contatti : function() {
    this.contacts.forEach ((contact) => console.log(`${contact.nome} ${contact.telefono}`));

},
    aggiungiContatto : function (nome, telefono) {
        this.contacts.push({nome : nome, telefono : telefono})
    },

    rimuoviContatto: function(nome_rimosso) {
        
        let index = this.contacts.findIndex(contact => contact.nome === nome_rimosso);
        
        if(index !== -1) {
            this.contacts.splice(index, 1);
            console.log(`${nome_rimosso} è stato cancellato`);
        } else {
            console.log(`${nome_rimosso} non è presente in rubrica`);
        }
    },
    modificaContatto : function (nome_cercato,nuovo_nome, nuovo_telefono){
        let contatto = this.contacts.find(contact => contact.nome === nome_cercato);
        if(contatto) {
            contatto.nome = nuovo_nome;
            contatto.telefono = nuovo_telefono;
        } else {
        console.log("Contatto non trovato");
        }
    },
};

rubrica.rimuoviContatto('Paola');

rubrica.aggiungiContatto('pippo', 1234567890);

rubrica.modificaContatto('Nicola','nicola nuovo', 30000);

rubrica.mostra_contatti();
