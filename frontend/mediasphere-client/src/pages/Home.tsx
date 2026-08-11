import { Bell, ChevronRight, Plus, Search as SearchIcon } from "lucide-react";
import { activities, media } from "../data";
import { ActivityCard, MediaCard, Stat } from "../components/UI";
export function Home() {
  const h = new Date().getHours();
  const greet =
    h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  return (
    <div className="page home-page">
      <header className="page-head">
        <div>
          <h1>
            {greet}, Omar! <span>👋</span>
          </h1>
          <p>Track. Review. Share your journey.</p>
        </div>
        <div className="head-actions">
          <button className="icon-btn">
            <SearchIcon />
          </button>
          <button className="icon-btn">
            <Bell />
          </button>
          <button className="primary">
            <Plus /> Add New
          </button>
        </div>
      </header>
      <section className="stats">
        <Stat
          icon="▣"
          label="Total Items"
          value="247"
          delta="↗ 12 this month"
        />
        <Stat
          icon="◷"
          label="Hours Spent"
          value="1,432h"
          delta="↗ 230h this month"
        />
        <Stat
          icon="★"
          label="Average Rating"
          value="4.2"
          delta="↗ 0.3 this month"
        />
      </section>
      <section>
        <div className="section-title">
          <h2>Continue Where You Left Off</h2>
          <button>
            View all <ChevronRight />
          </button>
        </div>
        <div className="continue-grid">
          {media.slice(0, 5).map((x) => (
            <MediaCard key={x.id} item={x} />
          ))}
        </div>
      </section>
      <section>
        <div className="section-title">
          <h2>Recent Activity</h2>
          <button>
            View all <ChevronRight />
          </button>
        </div>
        <div className="activity-list">
          {activities.slice(0, 2).map((x) => (
            <ActivityCard key={x.id} item={x} />
          ))}
        </div>
      </section>
    </div>
  );
}
