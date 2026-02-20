import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'My Writing Style',
    Img: require('@site/static/img/MyWritingStyle.png').default,
    description: (
      <>
        Get a feel for my writing style
      </>
    ),
  },
  {
    title: 'Tailored for Different Audiences',
    Img: require('@site/static/img/MultipleAudiences.png').default,
    description: (
      <>
        I show ways in which I address multiple audiences
      </>
    ),
  },
  {
    title: 'Multiple Formats',
    Img: require('@site/static/img/MultipleFormats.png').default,
    description: (
      <>
        User guides, developer docs, and release notes
      </>
    ),
  },
];

function Feature({Img, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <img src={Img} class="homepage-image"/>
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
