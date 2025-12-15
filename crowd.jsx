export default function CrowdFundPage() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-semibold text-emerald-600">
            CrowdFund
          </h1>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
          {/* Left: Image Placeholder */}
          <div className="rounded-xl bg-gray-200 h-[420px]" />

          {/* Right: Project Info */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">
              SmartHub: The All-in-One Home Control Center
            </h2>

            <p className="text-gray-600">
              Transform your living space into a truly smart home. SmartHub
              integrates with 200+ devices, offering voice control, automation,
              and energy monitoring from one elegant hub.
            </p>

            <div className="flex gap-3">
              <button className="px-4 py-2 border rounded-lg text-sm">
                Save Project
              </button>
              <button className="px-4 py-2 border rounded-lg text-sm">
                Share
              </button>
            </div>

            {/* Funding Card */}
            <div className="border rounded-xl p-6 space-y-4">
              <div className="flex justify-between">
                <div>
                  <p className="text-emerald-600 text-lg font-semibold">
                    $87,234
                  </p>
                  <p className="text-sm text-gray-500">
                    pledged of $50,000 goal
                  </p>
                </div>

                <div>
                  <p className="font-semibold">781</p>
                  <p className="text-sm text-gray-500">backers</p>
                </div>

                <div>
                  <p className="font-semibold">23</p>
                  <p className="text-sm text-gray-500">days to go</p>
                </div>
              </div>

              <div className="h-2 bg-gray-200 rounded-full">
                <div className="h-full w-full bg-gray-900 rounded-full" />
              </div>

              <p className="text-sm text-gray-500">100% funded</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 space-y-6">
        <h3 className="text-lg font-semibold">About This Project</h3>

        <div className="bg-white border rounded-xl p-6 space-y-4">
          <p>
            After years of R&D, we’re excited to introduce SmartHub — a device
            that makes smart homes intuitive, accessible, and beautiful.
          </p>

          <p>
            Control lights, security, entertainment, and more through voice
            commands or our elegant mobile app.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            <StatCard value="200+" label="Compatible Devices" />
            <StatCard value="30%" label="Energy Savings" />
            <StatCard value="4.8★" label="Beta Rating" />
          </div>
        </div>
      </section>

      {/* Rewards */}
      <section className="max-w-6xl mx-auto px-6 py-16 space-y-8">
        <h3 className="text-lg font-semibold">Support & Rewards</h3>

        <RewardCard
          price="$49"
          title="Early Bird Special"
          desc="Limited early access for first supporters."
          items={[
            "1× SmartHub Device",
            "Standard shipping",
            "Exclusive color option",
          ]}
          backers="127 backers"
          delivery="Jul 2024"
        />

        <RewardCard
          price="$79"
          title="Standard Package"
          desc="Everything you need to get started."
          items={[
            "1× SmartHub Device",
            "Carrying case",
            "1-year warranty",
          ]}
          backers="342 backers"
          delivery="Aug 2024"
        />
      </section>

      {/* Risks */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold mb-2">Risks & Challenges</h3>
          <p className="text-gray-600">
            Hardware projects may face manufacturing or supply chain delays.
            We’re working with experienced partners and will keep backers
            updated throughout the process.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-6">
        <p className="text-center text-sm text-gray-500">
          © 2024 CrowdFund. Demo UI for a crowdfunding platform.
        </p>
      </footer>
    </div>
  );
}

/* ---------- Helper Components ---------- */

function StatCard({ value, label }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 text-center">
      <p className="text-emerald-600 font-semibold">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
}

function RewardCard({ price, title, desc, items, backers, delivery }) {
  return (
    <div className="bg-white border rounded-xl p-6 space-y-4">
      <div>
        <h4 className="font-semibold">
          Pledge {price} or more
        </h4>
        <p className="text-emerald-600">{title}</p>
      </div>

      <p className="text-gray-600">{desc}</p>

      <ul className="text-sm text-gray-600 space-y-1">
        {items.map((item) => (
          <li key={item}>✓ {item}</li>
        ))}
      </ul>

      <div className="flex justify-between text-sm text-gray-500 border-t pt-3">
        <span>{backers}</span>
        <span>Est. delivery: {delivery}</span>
      </div>

      <button className="w-full bg-gray-900 text-white py-2 rounded-lg">
        Select Reward
      </button>
    </div>
  );
}
