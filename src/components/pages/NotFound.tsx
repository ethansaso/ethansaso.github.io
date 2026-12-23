import { Link } from "@tanstack/react-router";
import { LucideArrowLeft } from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";
import Icon from "../util/Icon";
import PageHeader from "../util/PageHeader";

function NotFound() {
  usePageTitle("Page not found");

  return (
    <div className="container mx-auto px-6 md:px-10">
      <PageHeader title="This trail doesn't go anywhere">
        <p>The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn btn-primary mt-8 rounded-full px-6">
          <Icon icon={LucideArrowLeft} size={4.5} />
          Back home
        </Link>
      </PageHeader>
    </div>
  );
}

export default NotFound;
