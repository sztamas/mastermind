Mastermind
==========

You can usually try the working latest version at: 

https://tamas-szabo.com/demos/mastermind/

I was playing around with ReactJS, Redux, ImmutableJS, ES6.
The game was just something that I found interesting enough to try to implement...

Running it
----------

With [nvm](https://github.com/nvm-sh/nvm), for the Node version in `.nvmrc`:

    nvm use
    npm install
    npm run dev       # dev server at http://localhost:5173
    npm test
    npm run build     # into dist/
    npm run preview   # serves dist/ at http://localhost:4173

Pushes to `next_release` deploy to UAT and pushes to `master` to production, through
GitHub Actions (`.github/workflows/deploy.yml`); other branches are only built and
tested.

