import React from 'react';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import styles from '../../../pages/index.module.css';
import HomepageFeatures from '../../../components/HomepageFeatures';

// The 404 page: what happened, the two ways on, and every product as on the homepage. The theme's own page only
// asked the reader to complain to the site that linked here.
export default function NotFoundContent() {
  return (
    <>
      <header className={styles.heroBanner}>
        <div className="container">
          <h1 className={styles.title}>
            <Translate id="theme.NotFound.title" description="The title of the 404 page">
              Page Not Found
            </Translate>
          </h1>
          <span className={styles.bar} aria-hidden="true" />
          <p className={styles.lead}>
            <Translate id="notFound.text" description="The text of the 404 page">
              The page may have moved. Search the documentation, or pick a product below.
            </Translate>
          </p>
          <p className={styles.actions}>
            <Link className="button button--primary button--lg" to="/search/">
              <Translate id="notFound.search" description="The search button of the 404 page">
                Search documentation
              </Translate>
            </Link>
            <Link className="button button--outline button--primary button--lg" to="/">
              <Translate id="notFound.home" description="The homepage button of the 404 page">
                Go to homepage
              </Translate>
            </Link>
          </p>
        </div>
      </header>
      <main>
        <HomepageFeatures />
      </main>
    </>
  );
}
