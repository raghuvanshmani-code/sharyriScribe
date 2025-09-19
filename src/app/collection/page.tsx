import { AppLayout } from '@/components/shared/app-layout';
import ShayariCollection from '@/components/shayari/shayari-collection';

export default function CollectionPage() {
  return (
    <AppLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight font-headline">My Collection</h2>
        </div>
        <ShayariCollection />
      </div>
    </AppLayout>
  );
}
