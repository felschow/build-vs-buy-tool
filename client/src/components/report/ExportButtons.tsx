import React, { useState } from 'react';
import type { Assessment, ExportOptions } from '../../types/index';
import {
  exportToPDF,
  exportToWord,
  exportToExcel,
  exportToImage
} from '../../services/exportService';
import {
  FileText,
  FileSpreadsheet,
  FileImage,
  Download,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface ExportButtonsProps {
  assessment: Assessment;
  options?: ExportOptions;
}

type ExportFormat = 'pdf' | 'word' | 'excel' | 'image';

interface ExportStatus {
  format: ExportFormat | null;
  loading: boolean;
  success: boolean;
  error: string | null;
}

export const ExportButtons: React.FC<ExportButtonsProps> = ({
  assessment,
  options = {
    includeCharts: true,
    includeNotes: true,
    includeNextSteps: true
  }
}) => {
  const [exportStatus, setExportStatus] = useState<ExportStatus>({
    format: null,
    loading: false,
    success: false,
    error: null
  });

  const handleExport = async (format: ExportFormat) => {
    setExportStatus({
      format,
      loading: true,
      success: false,
      error: null
    });

    try {
      switch (format) {
        case 'pdf':
          await exportToPDF(assessment, options);
          break;
        case 'word':
          await exportToWord(assessment, options);
          break;
        case 'excel':
          await exportToExcel(assessment, options);
          break;
        case 'image':
          await exportToImage(assessment, options);
          break;
      }

      setExportStatus({
        format,
        loading: false,
        success: true,
        error: null
      });

      // Reset success state after 3 seconds
      setTimeout(() => {
        setExportStatus(prev => ({ ...prev, success: false, format: null }));
      }, 3000);
    } catch (error) {
      setExportStatus({
        format,
        loading: false,
        success: false,
        error: error instanceof Error ? error.message : 'Export failed'
      });

      // Reset error state after 5 seconds
      setTimeout(() => {
        setExportStatus(prev => ({ ...prev, error: null, format: null }));
      }, 5000);
    }
  };

  const exportButtons = [
    {
      format: 'pdf' as ExportFormat,
      label: 'Export PDF',
      icon: FileText,
      color: 'red',
      description: 'Download as PDF document'
    },
    {
      format: 'word' as ExportFormat,
      label: 'Export Word',
      icon: FileText,
      color: 'blue',
      description: 'Download as Word document'
    },
    {
      format: 'excel' as ExportFormat,
      label: 'Export Excel',
      icon: FileSpreadsheet,
      color: 'green',
      description: 'Download as Excel spreadsheet'
    },
    {
      format: 'image' as ExportFormat,
      label: 'Export Image',
      icon: FileImage,
      color: 'purple',
      description: 'Download as PNG image'
    }
  ];

  const getButtonClasses = (format: ExportFormat, color: string) => {
    const isLoading = exportStatus.loading && exportStatus.format === format;
    const isSuccess = exportStatus.success && exportStatus.format === format;
    const isError = exportStatus.error && exportStatus.format === format;

    const baseClasses = 'flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

    if (isSuccess) {
      return `${baseClasses} bg-green-600 text-white`;
    }

    if (isError) {
      return `${baseClasses} bg-red-600 text-white`;
    }

    const colorClasses: Record<string, string> = {
      red: 'bg-red-600 hover:bg-red-700 text-white shadow-sm hover:shadow-md',
      blue: 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md',
      green: 'bg-green-600 hover:bg-green-700 text-white shadow-sm hover:shadow-md',
      purple: 'bg-purple-600 hover:bg-purple-700 text-white shadow-sm hover:shadow-md'
    };

    return `${baseClasses} ${colorClasses[color] || colorClasses.blue}`;
  };

  const getButtonContent = (format: ExportFormat, label: string, Icon: React.ElementType) => {
    const isLoading = exportStatus.loading && exportStatus.format === format;
    const isSuccess = exportStatus.success && exportStatus.format === format;
    const isError = exportStatus.error && exportStatus.format === format;

    if (isLoading) {
      return (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Exporting...</span>
        </>
      );
    }

    if (isSuccess) {
      return (
        <>
          <CheckCircle2 className="w-5 h-5" />
          <span>Exported!</span>
        </>
      );
    }

    if (isError) {
      return (
        <>
          <AlertCircle className="w-5 h-5" />
          <span>Failed</span>
        </>
      );
    }

    return (
      <>
        <Icon className="w-5 h-5" />
        <span>{label}</span>
        <Download className="w-4 h-4 ml-1" />
      </>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Export Options</h3>
          <p className="text-sm text-gray-600">
            Download the assessment report in your preferred format
          </p>
        </div>
      </div>

      {/* Export Buttons Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {exportButtons.map((button) => (
          <div key={button.format} className="relative">
            <button
              onClick={() => handleExport(button.format)}
              disabled={exportStatus.loading}
              className={getButtonClasses(button.format, button.color)}
              title={button.description}
            >
              {getButtonContent(button.format, button.label, button.icon)}
            </button>
            {exportStatus.error && exportStatus.format === button.format && (
              <div className="absolute top-full left-0 right-0 mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                {exportStatus.error}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Export Options Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">
          What's included in exports:
        </h4>
        <ul className="text-sm text-blue-800 space-y-1">
          {options.includeCharts && (
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>Visual charts and graphs</span>
            </li>
          )}
          {options.includeNotes && (
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>Assessment notes and comments</span>
            </li>
          )}
          {options.includeNextSteps && (
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>Recommended next steps</span>
            </li>
          )}
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            <span>Complete dimension scores and analysis</span>
          </li>
        </ul>
      </div>

      {/* Format-specific notes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600">
        <div className="flex items-start gap-2 p-2 bg-gray-50 rounded">
          <FileText className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-gray-900">PDF:</span> Best for sharing and printing. Preserves formatting.
          </div>
        </div>
        <div className="flex items-start gap-2 p-2 bg-gray-50 rounded">
          <FileText className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-gray-900">Word:</span> Editable document format for customization.
          </div>
        </div>
        <div className="flex items-start gap-2 p-2 bg-gray-50 rounded">
          <FileSpreadsheet className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-gray-900">Excel:</span> Data analysis with scores in spreadsheet format.
          </div>
        </div>
        <div className="flex items-start gap-2 p-2 bg-gray-50 rounded">
          <FileImage className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-gray-900">Image:</span> Visual snapshot for presentations or reports.
          </div>
        </div>
      </div>
    </div>
  );
};
