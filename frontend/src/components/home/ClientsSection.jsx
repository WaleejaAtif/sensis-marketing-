import { Award } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import { clientsData } from "../../data/clientsData";

const fallbackClients = [
  "Gandhara City",
  "Property Time",
  "Asset Management Group",
  "ECHO by Mehar Group",
  "Gandhara Enclave",
  "Kohinoor City Chakwal",
  "Khanpur Arcade",
  "Home Town Mart",
  "Sahulat Mart",
  "Mavi Beauty Zone",
  "Mehar Group",
  "Global Village",
  "Halaqat",
];

const ClientsSection = () => {
  const hasRealData =
    Array.isArray(clientsData) &&
    clientsData.length > 0 &&
    clientsData[0].name !== "Client One";

  const list = hasRealData
    ? clientsData
    : fallbackClients.map((name, idx) => ({
        id: idx + 1,
        name,
        logo: "",
      }));

  return (
    <section id="clients-section" className="section clients-section">
      <div className="container">
        <div className="clients-header-row">
          <SectionTitle
            eyebrow="TRUSTED BY BRANDS"
            title="Clients Who Build With Us."
            description="Partnering with real estate developments, retail brands, corporate groups, and media ventures."
          />

          <div className="clients-trust-pill">
            <Award size={16} />
            <span>Cross-Industry &amp; Cultural Impact</span>
          </div>
        </div>

        <div className="clients-grid">
          {list.map((client, idx) => (
            <div
              className="client-item"
              key={client.id ?? `${client.name}-${idx}`}
              title={client.name}
            >
              {client.logo ? (
                <>
                  <div className="client-logo-frame">
                    <img src={client.logo} alt={`${client.name} logo`} />
                  </div>
                  <span className="client-name-text">{client.name}</span>
                </>
              ) : (
                <span className="client-name-text">{client.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;