import { useState } from 'react';
import {
  Button,
  Input,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  Alert,
  Badge,
  Avatar,
  AvatarGroup,
  Checkbox,
  Progress,
  ProgressRing,
  Toggle,
  Select,
  Modal,
  Tabs,
  SkeletonCard,
  SkeletonTable,
  Breadcrumb,
  BreadcrumbHome,
  Dropdown,
  Spinner,
  Tag,
  TagGroup,
  Textarea,
  Radio,
  RadioCard,
  Stepper,
} from './components';
import { Bell, Settings, User, Edit2, Trash2, Download, Copy } from 'lucide-react';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [selectValue, setSelectValue] = useState('');
  const [checkboxValue, setCheckboxValue] = useState(false);
  const [toggleValue, setToggleValue] = useState(false);
  const [radioValue, setRadioValue] = useState('option1');
  const [currentStep, setCurrentStep] = useState(1);

  const selectOptions = [
    { value: 'react', label: 'React' },
    { value: 'vue', label: 'Vue' },
    { value: 'angular', label: 'Angular' },
    { value: 'svelte', label: 'Svelte' },
  ];

  const radioOptions = [
    { value: 'option1', label: 'Standard Plan - $29/month' },
    { value: 'option2', label: 'Pro Plan - $59/month' },
    { value: 'option3', label: 'Enterprise Plan - $99/month' },
  ];

  const dropdownItems = [
    { id: 'edit', label: 'Edit', icon: <Edit2 size={16} />, onClick: () => alert('Edit clicked') },
    { id: 'duplicate', label: 'Duplicate', icon: <Copy size={16} />, onClick: () => alert('Duplicate clicked') },
    { id: 'download', label: 'Download', icon: <Download size={16} />, onClick: () => alert('Download clicked') },
    { id: 'delete', label: 'Delete', icon: <Trash2 size={16} />, danger: true, onClick: () => alert('Delete clicked') },
  ];

  const steps = [
    { id: '1', title: 'Account', description: 'Create your account' },
    { id: '2', title: 'Profile', description: 'Complete your profile' },
    { id: '3', title: 'Settings', description: 'Configure settings' },
    { id: '4', title: 'Complete', description: 'All done!' },
  ];

  const tabsData = [
    {
      id: 'overview',
      label: 'Overview',
      icon: <User size={16} />,
      content: <p className="text-gray-600">This is the overview tab content. It shows general information about your dashboard.</p>,
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: <Bell size={16} />,
      content: <p className="text-gray-600">Analytics tab shows detailed metrics and performance data for your application.</p>,
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <Settings size={16} />,
      content: <p className="text-gray-600">Configure your application settings here. All changes are saved automatically.</p>,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Design System</h1>
              <p className="text-sm text-gray-500">React + Tailwind CSS Component Library</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="success" dot>Live Demo</Badge>
              <Avatar name="Sarah Chen" size="md" status="online" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Breadcrumb */}
        <Card padding="sm">
          <Breadcrumb
            items={[
              { label: 'Home', href: '#', icon: <BreadcrumbHome /> },
              { label: 'Components', href: '#' },
              { label: 'Demo Dashboard' },
            ]}
          />
        </Card>

        {/* Alerts */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Alerts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Alert type="info" title="Information">
              This is an informational message for the user.
            </Alert>
            <Alert type="success" title="Success">
              Your changes have been saved successfully.
            </Alert>
            <Alert type="warning" title="Warning">
              Please review your input before proceeding.
            </Alert>
            <Alert type="error" title="Error" dismissible onDismiss={() => {}}>
              An error occurred while processing your request.
            </Alert>
          </div>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Buttons</h2>
          <Card>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
              <Button loading>Loading</Button>
              <Button disabled>Disabled</Button>
            </div>
          </Card>
        </section>

        {/* Badges */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Badges</h2>
          <Card>
            <div className="flex flex-wrap gap-3">
              <Badge>Default</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge size="lg" variant="primary" dot>With Dot</Badge>
              <Badge size="sm">Small</Badge>
            </div>
          </Card>
        </section>

        {/* Tags */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Tags</h2>
          <Card>
            <TagGroup>
              <Tag variant="default">Design</Tag>
              <Tag variant="primary">React</Tag>
              <Tag variant="success" removable onRemove={() => {}}>Removable</Tag>
              <Tag variant="warning">UI/UX</Tag>
              <Tag variant="danger">Bug</Tag>
            </TagGroup>
          </Card>
        </section>

        {/* Input Fields */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Input Fields</h2>
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter password"
              />
              <Input
                label="With Error"
                placeholder="Invalid input"
                error="This field is required"
              />
              <Input
                label="Disabled"
                placeholder="Disabled input"
                disabled
              />
            </div>
          </Card>
        </section>

        {/* Textarea */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Textarea</h2>
          <Card>
            <Textarea
              label="Message"
              placeholder="Write your message here..."
              rows={3}
            />
          </Card>
        </section>

        {/* Select */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Select</h2>
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Framework"
                options={selectOptions}
                value={selectValue}
                onChange={setSelectValue}
                placeholder="Choose a framework"
              />
              <Select
                label="Disabled Select"
                options={selectOptions}
                disabled
                placeholder="Disabled"
              />
            </div>
          </Card>
        </section>

        {/* Checkbox & Toggle */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Checkbox & Toggle</h2>
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Checkbox</h3>
                <Checkbox
                  label="Accept terms and conditions"
                  checked={checkboxValue}
                  onChange={setCheckboxValue}
                />
                <Checkbox label="Disabled unchecked" disabled />
                <Checkbox label="Disabled checked" checked disabled />
                <Checkbox label="Indeterminate" indeterminate />
              </div>
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Toggle</h3>
                <Toggle
                  label="Enable notifications"
                  checked={toggleValue}
                  onChange={setToggleValue}
                />
                <Toggle size="sm" label="Small toggle" />
                <Toggle size="lg" label="Large toggle" />
                <Toggle disabled label="Disabled toggle" />
                <Toggle checked disabled label="Disabled on" />
              </div>
            </div>
          </Card>
        </section>

        {/* Radio */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Radio</h2>
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Radio
                name="plan"
                options={radioOptions}
                value={radioValue}
                onChange={setRadioValue}
              />
              <RadioCard
                options={radioOptions}
                value={radioValue}
                onChange={setRadioValue}
              />
            </div>
          </Card>
        </section>

        {/* Avatars */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Avatars</h2>
          <Card>
            <div className="flex items-center gap-6 flex-wrap">
              <Avatar name="John Doe" size="sm" />
              <Avatar name="Jane Smith" size="md" status="online" />
              <Avatar name="Bob Wilson" size="lg" status="away" />
              <Avatar name="Alice Brown" size="xl" status="busy" />
              <Avatar name="Charlie Davis" size="lg" status="offline" />
              <Avatar
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
                alt="User photo"
                size="lg"
              />
            </div>
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Avatar Group</h3>
              <AvatarGroup max={3}>
                <Avatar name="User One" size="md" />
                <Avatar name="User Two" size="md" />
                <Avatar name="User Three" size="md" />
                <Avatar name="User Four" size="md" />
                <Avatar name="User Five" size="md" />
              </AvatarGroup>
            </div>
          </Card>
        </section>

        {/* Progress */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Progress</h2>
          <Card>
            <div className="space-y-6">
              <Progress value={75} showLabel />
              <Progress value={45} color="success" size="lg" />
              <Progress value={85} color="warning" animated />
              <Progress value={30} color="danger" size="sm" />
              <div className="flex gap-6">
                <ProgressRing value={85} />
                <ProgressRing value={60} color="#22c55e" />
                <ProgressRing value={92} color="#f59e0b" size={80} strokeWidth={8} />
              </div>
            </div>
          </Card>
        </section>

        {/* Cards */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card variant="default" hoverable>
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">This is a default card with hover effect.</p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="primary">Action</Button>
              </CardFooter>
            </Card>
            <Card variant="outlined" hoverable>
              <CardHeader>
                <CardTitle>Outlined Card</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">This card has a bold border outline.</p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="outline">Learn More</Button>
              </CardFooter>
            </Card>
            <Card variant="elevated" hoverable>
              <CardHeader>
                <CardTitle>Elevated Card</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">This card has a prominent shadow.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Tabs */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Tabs</h2>
          <Card>
            <Tabs tabs={tabsData} variant="underline" />
          </Card>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card padding="sm">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Pills Variant</h3>
              <Tabs tabs={tabsData} variant="pills" />
            </Card>
            <Card padding="sm">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Boxed Variant</h3>
              <Tabs tabs={tabsData} variant="boxed" />
            </Card>
          </div>
        </section>

        {/* Stepper */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Stepper</h2>
          <Card>
            <Stepper steps={steps} currentStep={currentStep} />
            <div className="mt-6 flex gap-3">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
              >
                Previous
              </Button>
              <Button
                variant="primary"
                onClick={() => setCurrentStep(Math.min(3, currentStep + 1))}
                disabled={currentStep === 3}
              >
                Next
              </Button>
            </div>
          </Card>
          <Card className="mt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-4">Vertical Stepper</h3>
            <Stepper steps={steps} currentStep={2} orientation="vertical" />
          </Card>
        </section>

        {/* Dropdown */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Dropdown</h2>
          <Card>
            <div className="flex gap-4 flex-wrap">
              <Dropdown
                trigger={<Button variant="outline">Click Me</Button>}
                items={dropdownItems}
              />
              <Dropdown
                trigger={<Button variant="outline">Right Aligned</Button>}
                items={dropdownItems}
                align="right"
              />
              <Dropdown
                trigger={<Button variant="outline">Hover Mode</Button>}
                items={dropdownItems}
                type="hover"
              />
              <Dropdown
                trigger={<Button variant="primary">Actions</Button>}
                items={dropdownItems}
              />
            </div>
          </Card>
        </section>

        {/* Modal */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Modal</h2>
          <Card>
            <div className="flex gap-3">
              <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                Open Modal
              </Button>
            </div>
          </Card>
          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title="Confirm Action"
            footer={
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                  Confirm
                </Button>
              </div>
            }
          >
            <p className="text-gray-600">
              Are you sure you want to proceed with this action? This operation cannot be undone.
            </p>
          </Modal>
        </section>

        {/* Skeleton */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Skeleton Loaders</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
          <Card className="mt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Table Skeleton</h3>
            <SkeletonTable rows={4} />
          </Card>
        </section>

        {/* Loading States */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Loading States</h2>
          <Card>
            <div className="flex items-center gap-6 flex-wrap">
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
              <Spinner color="gray" />
              <Spinner color="white" />
              <div className="px-4 py-2 bg-primary-600 rounded-lg">
                <Spinner color="white" size="sm" />
              </div>
            </div>
          </Card>
        </section>

        {/* Dashboard Stats Example */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Dashboard Example</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">12,847</p>
                  <Badge variant="success" size="sm">+12.5%</Badge>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="text-primary-600" size={24} />
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">$54,239</p>
                  <Badge variant="success" size="sm">+8.2%</Badge>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xl">$</span>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Active Sessions</p>
                  <p className="text-2xl font-bold text-gray-900">1,284</p>
                  <Badge variant="warning" size="sm">-2.1%</Badge>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Bell className="text-yellow-600" size={24} />
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Completion Rate</p>
                  <p className="text-2xl font-bold text-gray-900">94.2%</p>
                  <Progress value={94} size="sm" color="success" />
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <ProgressRing value={94} size={48} strokeWidth={4} color="#9333ea" />
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-gray-200">
          <p className="text-gray-500 text-sm">
            Design System built with React + TypeScript + Tailwind CSS
          </p>
          <p className="text-gray-400 text-xs mt-1">
            20+ Components with all states
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
