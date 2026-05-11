import express from 'express';
import { insults } from './data/insults.js';

// Config
const app = express();
const PORT = 8080;

// Middlewares
app.use(express.json());

// Routes
app.get('/insults', (request, response) => {
    const { query } = request.query;
    if(query) {
        const filtered = insults.filter(i => i.insult.includes(query));
        response.json({
            success : true,
            insults : filtered
        })
    }

    response.json({
        success : true,
        insults : insults
    })
});

app.get('/insults/:id', (request, response) => {
    const { id } = request.params;
    const insult = insults.find(i => i.id === Number(id));

    if(insult) {
        response.json({
            success : true,
            insult : insult
        });
    } else {
        response.status(404).json({
            success : false,
            message : 'No matching insult found'
        })
    }
})

app.post('/insults', (request, response) => {
    console.log(request.body);
    
    const { insult, play } = request.body;
    insults.push({
        id : insults.length + 1,
        insult : insult,
        play : play
    });
    response.status(201).json({
        success : true,
        message : 'New insult successfully added',
        insults : insults,
        method : request.method
    });
});

app.put('/insults/:id', (request, response) => {
    const { insult, play } = request.body;
    const { id } = request.params;
    insults.map(i => {
        if(i.id === Number(id)) {
            i.insult = insult;
            i.play = play;
        }
    })
    response.status(201).json({
        success : true,
        message : 'Insult updated successfully',
        insults : insults
    });
})

app.delete('/insults/:id', (request, response) => {
    const { id } = request.params;
    const filtered = insults.filter(i => i.id !== Number(id));
    insults.length = 0;
    insults.push(...filtered);
    response.json({
        success : true,
        message : 'Insult successfully removed',
        insults : filtered
    });
})

app.get('/movies', (request, response) => {
    response.status(201).json({
        success : true,
        message : 'Movies found!',
        movies : [
            'Gladiator',
            'Gudfadern',
            'Knives Out'
        ]
    });
});

app.get('/home', (request, response) => {
    response.send('<h1>Välkommen till min hemsida</h1>');
});

app.get('/about', (request, response) => {
    response.send('<h1>Välkomen till min aboutsida!</h1>');
})

// Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}...`);
});