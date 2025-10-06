const BASE_URL = 'https://jsonplaceholder.typicode.com';

function makeRequest(url, callback) {
  fetch(url)
    .then(response => response.json())
    .then(data => callback(null, data))
    .catch(error => callback(error, null));
}

function getPostsSortedByTitleLength(callback) {
  makeRequest(`${BASE_URL}/posts`, (error, data) => {
    if (error) return callback(error);
    const sortedPosts = data.sort((a, b) => b.title.length - a.title.length);
    callback(null, sortedPosts);
  });
}

function getCommentsSortedByName(callback) {
  makeRequest(`${BASE_URL}/comments`, (error, data) => {
    if (error) return callback(error);
    const sortedComments = data.sort((a, b) => a.name.localeCompare(b.name));
    callback(null, sortedComments);
  });
}

function getUsersWithSelectedFields() {
  return fetch(`${BASE_URL}/users`)
    .then(response => response.json())
    .then(users => users.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone
    })));
}

function getIncompleteTodos() {
  return fetch(`${BASE_URL}/todos`)
    .then(response => response.json())
    .then(todos => todos.filter(todo => !todo.completed));
}

async function getPostsSortedByTitleLengthAsync() {
  const response = await fetch(`${BASE_URL}/posts`);
  const posts = await response.json();
  return posts.sort((a, b) => b.title.length - a.title.length);
}

async function getCommentsSortedByNameAsync() {
  const response = await fetch(`${BASE_URL}/comments`);
  const comments = await response.json();
  return comments.sort((a, b) => a.name.localeCompare(b.name));
}

async function getUsersWithSelectedFieldsAsync() {
  const response = await fetch(`${BASE_URL}/users`);
  const users = await response.json();
  return users.map(user => ({
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
    phone: user.phone
  }));
}

async function getIncompleteTodosAsync() {
  const response = await fetch(`${BASE_URL}/todos`);
  const todos = await response.json();
  return todos.filter(todo => !todo.completed);
}

getPostsSortedByTitleLength((error, posts) => {
  if (!error) {
    console.log('Посты отсортированные по длине заголовка:', posts.slice(0, 3));
  }
});

getCommentsSortedByName((error, comments) => {
  if (!error) {
    console.log('Комментарии отсортированные по имени:', comments.slice(0, 3));
  }
});

getUsersWithSelectedFields()
  .then(users => console.log('Пользователи с выбранными полями:', users.slice(0, 3)));

getIncompleteTodos()
  .then(todos => console.log('Незавершенные задачи:', todos.slice(0, 3)));

async function runAsyncTests() {
  const posts = await getPostsSortedByTitleLengthAsync();
  const comments = await getCommentsSortedByNameAsync();
  const users = await getUsersWithSelectedFieldsAsync();
  const todos = await getIncompleteTodosAsync();
  
  console.log('Асинхронные посты:', posts.slice(0, 3));
  console.log('Асинхронные комментарии:', comments.slice(0, 3));
  console.log('Асинхронные пользователи:', users.slice(0, 3));
  console.log('Асинхронные задачи:', todos.slice(0, 3));
}

runAsyncTests();


// После выполнения кода:
/*
  Пользователи с выбранными полями: [
    {
      id: 1,
      name: 'Leanne Graham',
      username: 'Bret',
      email: 'Sincere@april.biz',
      phone: '1-770-736-8031 x56442'
    },
    {
      id: 2,
      name: 'Ervin Howell',
      username: 'Antonette',
      email: 'Shanna@melissa.tv',
      phone: '010-692-6593 x09125'
    },
    {
      id: 3,
      name: 'Clementine Bauch',
      username: 'Samantha',
      email: 'Nathan@yesenia.net',
      phone: '1-463-123-4447'
    }
  ]
  Незавершенные задачи: [
    { userId: 1, id: 1, title: 'delectus aut autem', completed: false },
    {
      userId: 1,
      id: 2,
      title: 'quis ut nam facilis et officia qui',
      completed: false
    },
    { userId: 1, id: 3, title: 'fugiat veniam minus', completed: false }
  ]
  Посты отсортированные по длине заголовка: [
    {
      userId: 5,
      id: 50,
      title: 'repellendus qui recusandae incidunt voluptates tenetur qui omnis exercitationem',
      body: 'error suscipit maxime adipisci consequuntur recusandae\n' +
        'voluptas eligendi et est et voluptates\n' +
        'quia distinctio ab amet quaerat molestiae et vitae\n' +
        'adipisci impedit sequi nesciunt quis consectetur'
    },
    {
      userId: 5,
      id: 43,
      title: 'eligendi iste nostrum consequuntur adipisci praesentium sit beatae perferendis',
      body: 'similique fugit est\n' +
        'illum et dolorum harum et voluptate eaque quidem\n' +
        'exercitationem quos nam commodi possimus cum odio nihil nulla\n' +
        'dolorum exercitationem magnam ex et a et distinctio debitis'
    },
    {
      userId: 6,
      id: 60,
      title: 'consequatur placeat omnis quisquam quia reprehenderit fugit veritatis facere',
      body: 'asperiores sunt ab assumenda cumque modi velit\n' +
        'qui esse omnis\n' +
        'voluptate et fuga perferendis voluptas\n' +
        'illo ratione amet aut et omnis'
    }
  ]
  Комментарии отсортированные по имени: [
    {
      postId: 21,
      id: 104,
      name: 'a assumenda totam',
      email: 'Gabriel@oceane.biz',
      body: 'qui aperiam labore animi magnam odit est\n' +
        'ut autem eaque ea magni quas voluptatem\n' +
        'doloribus vel voluptatem nostrum ut debitis enim quaerat\n' +
        'ut esse eveniet aut'
    },
    {
      postId: 97,
      id: 483,
      name: 'a ipsa nihil sed impedit',
      email: 'Hermann.Kunde@rosina.us',
      body: 'quos aut rerum nihil est et\n' +
        'dolores commodi voluptas voluptatem excepturi et\n' +
        'et expedita dignissimos atque aut reprehenderit\n' +
        'quis quo soluta'
    },
    {
      postId: 36,
      id: 177,
      name: 'ab cupiditate blanditiis ea sunt',
      email: 'Naomie_Cronin@rick.co.uk',
      body: 'ut facilis sapiente\n' +
        'quia repellat autem et aut delectus sint\n' +
        'autem nulla debitis\n' +
        'omnis consequuntur neque'
    }
  ]
  Асинхронные посты: [
    {
      userId: 5,
      id: 50,
      title: 'repellendus qui recusandae incidunt voluptates tenetur qui omnis exercitationem',
      body: 'error suscipit maxime adipisci consequuntur recusandae\n' +
        'voluptas eligendi et est et voluptates\n' +
        'quia distinctio ab amet quaerat molestiae et vitae\n' +
        'adipisci impedit sequi nesciunt quis consectetur'
    },
    {
      userId: 5,
      id: 43,
      title: 'eligendi iste nostrum consequuntur adipisci praesentium sit beatae perferendis',
      body: 'similique fugit est\n' +
        'illum et dolorum harum et voluptate eaque quidem\n' +
        'exercitationem quos nam commodi possimus cum odio nihil nulla\n' +
        'dolorum exercitationem magnam ex et a et distinctio debitis'
    },
    {
      userId: 6,
      id: 60,
      title: 'consequatur placeat omnis quisquam quia reprehenderit fugit veritatis facere',
      body: 'asperiores sunt ab assumenda cumque modi velit\n' +
        'qui esse omnis\n' +
        'voluptate et fuga perferendis voluptas\n' +
        'illo ratione amet aut et omnis'
    }
  ]
  Асинхронные комментарии: [
    {
      postId: 21,
      id: 104,
      name: 'a assumenda totam',
      email: 'Gabriel@oceane.biz',
      body: 'qui aperiam labore animi magnam odit est\n' +
        'ut autem eaque ea magni quas voluptatem\n' +
        'doloribus vel voluptatem nostrum ut debitis enim quaerat\n' +
        'ut esse eveniet aut'
    },
    {
      postId: 97,
      id: 483,
      name: 'a ipsa nihil sed impedit',
      email: 'Hermann.Kunde@rosina.us',
      body: 'quos aut rerum nihil est et\n' +
        'dolores commodi voluptas voluptatem excepturi et\n' +
        'et expedita dignissimos atque aut reprehenderit\n' +
        'quis quo soluta'
    },
    {
      postId: 36,
      id: 177,
      name: 'ab cupiditate blanditiis ea sunt',
      email: 'Naomie_Cronin@rick.co.uk',
      body: 'ut facilis sapiente\n' +
        'quia repellat autem et aut delectus sint\n' +
        'autem nulla debitis\n' +
        'omnis consequuntur neque'
    }
  ]
  Асинхронные пользователи: [
    {
      id: 1,
      name: 'Leanne Graham',
      username: 'Bret',
      email: 'Sincere@april.biz',
      phone: '1-770-736-8031 x56442'
    },
    {
      id: 2,
      name: 'Ervin Howell',
      username: 'Antonette',
      email: 'Shanna@melissa.tv',
      phone: '010-692-6593 x09125'
    },
    {
      id: 3,
      name: 'Clementine Bauch',
      username: 'Samantha',
      email: 'Nathan@yesenia.net',
      phone: '1-463-123-4447'
    }
  ]
  Асинхронные задачи: [
    { userId: 1, id: 1, title: 'delectus aut autem', completed: false },
    {
      userId: 1,
      id: 2,
      title: 'quis ut nam facilis et officia qui',
      completed: false
    },
    { userId: 1, id: 3, title: 'fugiat veniam minus', completed: false }
  ]
*/
