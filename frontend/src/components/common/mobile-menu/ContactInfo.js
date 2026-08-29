import { useTranslations } from 'next-intl';

const ContactInfo = () => {
  const t = useTranslations('common');
  const contactInfo = [
    {
      id: 1,
      title: t('total_free_customer_care'),
      phone: "+(0) 123 050 945 02",
      phoneHref: "tel:+012305094502", // Updated phoneHref to use "tel" URI
    },
    {
      id: 2,
      title: t('need_live_support'),
      email: "hi@Baracah.com",
      emailHref: "mailto:hi@Baracah.com", // Updated emailHref to use "mailto" URI
    },
  ];

  return (
    <>
      {contactInfo.map((info) => (
        <div className="col-auto" key={info.id}>
          <div className="contact-info">
            <p className="info-title dark-color">{info.title}</p>
            {info.phone && (
              <h6 className="info-phone dark-color">
                <a href={info.phoneHref}>{info.phone}</a>
              </h6>
            )}
            {info.email && (
              <h6 className="info-mail dark-color">
                <a href={info.emailHref}>{info.email}</a>
              </h6>
            )}
          </div>
        </div>
      ))}
    </>
  );
};

export default ContactInfo;
